using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceBookingAPI.Data;
using ServiceBookingAPI.Models;

namespace ServiceBookingAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ServicesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ServicesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Services
        [HttpGet]
        public async Task<IActionResult> GetAllServices()
        {
            var services = await _context.Services.ToListAsync();

            return Ok(services);
        }

        // GET: api/Services/1
        [HttpGet("{id}")]
        public async Task<IActionResult> GetServiceById(int id)
        {
            var service = await _context.Services.FindAsync(id);

            if (service == null)
                return NotFound("Service not found");

            return Ok(service);
        }

        // POST: api/Services
        [HttpPost]
        public async Task<IActionResult> CreateServices(Services service)
        {
            await _context.Services.AddAsync(service);
            await _context.SaveChangesAsync();

            return Ok(service);
        }

        // PUT: api/Services/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateServices(int id, Services service)
        {
            if (id != service.Id)
                return BadRequest("Invalid Service ID");

            var existingService = await _context.Services.FindAsync(id);

            if (existingService == null)
                return NotFound("Service not found");

            _context.Entry(existingService).CurrentValues.SetValues(service);

            await _context.SaveChangesAsync();

            return Ok(existingService);
        }

        // DELETE: api/Services/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteServices(int id)
        {
            var service = await _context.Services.FindAsync(id);

            if (service == null)
                return NotFound("Service not found");

            _context.Services.Remove(service);

            await _context.SaveChangesAsync();

            return Ok("Service Deleted Successfully");
        }
    }
}