import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingApi } from '../../services/booking-api';

@Component({
  selector: 'app-admin-bookings',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-bookings.html',
  styleUrl: './admin-bookings.css'
})
export class AdminBookings implements OnInit {

  bookings: any[] = [];

  // Statistics
  pendingBookings = 0;
  confirmedBookings = 0;
  completedBookings = 0;
  cancelledBookings = 0;

  // Loading and updating
  loading = true;
  updatingBookingId: number | null = null;

  // Messages
  errorMessage = '';
  successMessage = '';

  constructor(
    private bookingApi: BookingApi,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  // Load all bookings
  loadBookings(): void {

    this.loading = true;
    this.errorMessage = '';

    this.bookingApi.getAllBookings().subscribe({

      next: (response: any) => {

        this.bookings = response || [];

        // Calculate statistics
        this.pendingBookings = this.getCount('Pending');

        this.confirmedBookings = this.getCount('Confirmed');

        this.completedBookings = this.getCount('Completed');

        this.cancelledBookings = this.getCount('Cancelled');

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.log('Booking Loading Error:', err);

        this.errorMessage = 'Unable to load bookings. Please try again.';

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

  // Count bookings according to status
  getCount(status: string): number {

    return this.bookings.filter((booking: any) =>
      booking.status?.toLowerCase() === status.toLowerCase()
    ).length;

  }

  // Update booking status
  updateStatus(id: number, status: string): void {

    if (this.updatingBookingId !== null) {
      return;
    }

    this.updatingBookingId = id;

    this.errorMessage = '';
    this.successMessage = '';

    this.bookingApi.updateBookingStatus(id, status).subscribe({

      next: (response: any) => {

        console.log('Status Updated:', response);

        this.successMessage =
          response.message || 'Booking status updated successfully!';

        // Reload latest bookings from database
        this.bookingApi.getAllBookings().subscribe({

          next: (data: any) => {

            this.bookings = data || [];

            this.pendingBookings = this.getCount('Pending');
            this.confirmedBookings = this.getCount('Confirmed');
            this.completedBookings = this.getCount('Completed');
            this.cancelledBookings = this.getCount('Cancelled');

            this.updatingBookingId = null;

            this.cdr.detectChanges();

          },

          error: (err: any) => {

            console.log('FULL BACKEND ERROR:');
            console.log(JSON.stringify(err.error, null, 2));

            console.log('VALIDATION ERRORS:');
            console.log(JSON.stringify(err.error?.errors, null, 2));

            this.errorMessage = 'Unable to update booking status.';

            this.updatingBookingId = null;

            this.cdr.detectChanges();

          }
        });

      },

      error: (err: any) => {

        console.log('Update Error:', err);
        console.log('Validation Errors:', err.error);

        this.errorMessage =
          err.error?.message ||
          'Unable to update booking status. Please try again.';

        this.updatingBookingId = null;

        this.cdr.detectChanges();

      }

    });

  }

  // Check if booking can be confirmed
  canConfirm(status: string): boolean {

    return status?.toLowerCase() === 'pending';

  }

  // Check if booking can be completed
  canComplete(status: string): boolean {

    return status?.toLowerCase() === 'confirmed';

  }

  // Check if booking can be cancelled
  canCancel(status: string): boolean {

    return status?.toLowerCase() === 'pending' ||
      status?.toLowerCase() === 'confirmed';

  }

  // Status CSS class
  getStatusClass(status: string): string {

    switch (status?.toLowerCase()) {

      case 'pending':
        return 'status-pending';

      case 'confirmed':
        return 'status-confirmed';

      case 'completed':
        return 'status-completed';

      case 'cancelled':
        return 'status-cancelled';

      default:
        return '';

    }

  }

}