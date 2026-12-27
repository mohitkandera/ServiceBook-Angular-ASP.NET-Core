using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceBookingAPI.Data;
using ServiceBookingAPI.Models;

namespace ServiceBookingAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BookingsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public BookingsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Get all bookings
        [HttpGet]
       
        public async Task<IActionResult> GetAllBookings()
        {
            var bookings = await _context.Bookings
                .Select(b => new
                {
                    id = b.Id,
                    userId = b.UserId,
                    serviceId = b.ServiceId,
                    bookingDate = b.BookingDate,
                    status = b.Status,
                    address = b.Address,

                    user = new
                    {
                        name = b.User!.Name,
                        email = b.User.Email
                    },

                    service = new
                    {
                        id = b.Service!.Id,
                        name = b.Service.Name,
                        description = b.Service.Description,
                        price = b.Service.Price
                    }
                })
                .ToListAsync();

            return Ok(bookings);
        }


        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetBookingsByUser(int userId)
        {
            var bookings = await _context.Bookings
                .Where(b => b.UserId == userId)
                .OrderByDescending(b => b.BookingDate)
                .Select(b => new
                {
                    id = b.Id,
                    userId = b.UserId,
                    serviceId = b.ServiceId,
                    bookingDate = b.BookingDate,
                    status = b.Status,
                    address = b.Address,

                    service = new
                    {
                        id = b.Service!.Id,
                        name = b.Service.Name,
                        description = b.Service.Description,
                        price = b.Service.Price
                    }
                })
                .ToListAsync();

            return Ok(bookings);
        }
        // Get booking by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetBookingById(int id)
        {
            var booking = await _context.Bookings
                .Include(b => b.User)
                .Include(b => b.Service)
                .FirstOrDefaultAsync(b => b.Id == id);

            if (booking == null)
                return NotFound("Booking not found");

            return Ok(booking);
        }

        // Create booking
        [HttpPost]
        public async Task<IActionResult> CreateBooking(Bookings booking)
        {
            var userExists = await _context.Users
                .AnyAsync(u => u.Id == booking.UserId);

            var serviceExists = await _context.Services
                .AnyAsync(s => s.Id == booking.ServiceId);

            if (!userExists || !serviceExists)
                return BadRequest("Invalid User ID or Service ID");

            booking.Id = 0;
            booking.BookingDate = DateTime.Now;
            booking.Status = "Pending";

            _context.Bookings.Add(booking);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Booking created successfully",
                bookingId = booking.Id,
                booking
            });
        }

        // Update Booking Status
        [HttpPut("{id}/status")]
        public async Task<IActionResult> UpdateBookingStatus(int id,[FromBody] UpdateBookingStatusRequest request)
        {
            var booking = await _context.Bookings.FindAsync(id);

            if (booking == null)
            {
                return NotFound(new { message = "Booking not found" });
            }

            var status = request.Status;

            var allowedStatuses = new[]
            {
        "Pending",
        "Confirmed",
        "Completed",
        "Cancelled"
    };

            if (string.IsNullOrWhiteSpace(status) ||
                !allowedStatuses.Contains(status))
            {
                return BadRequest(new { message = "Invalid booking status" });
            }

            booking.Status = status;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Booking status updated successfully!",
                bookingId = booking.Id,
                status = booking.Status
            });
        }
    }
}

namespace ServiceBookingAPI.Controllers
{
    public class UpdateBookingStatusRequest
    {
        public string Status { get; set; } = string.Empty;
    }
}