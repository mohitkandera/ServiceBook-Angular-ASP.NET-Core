import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookingApi } from '../../services/booking-api';

@Component({
  selector: 'app-my-bookings',
  imports: [CommonModule, RouterLink],
  templateUrl: './my-bookings.html',
  styleUrl: './my-bookings.css'
})
export class MyBookings implements OnInit {

  bookings: any[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private bookingApi: BookingApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadMyBookings();
  }

  loadMyBookings(): void {

    this.loading = true;
    this.errorMessage = '';

    const userId = Number(localStorage.getItem('userId'));

    if (!userId) {

      this.errorMessage = 'Please login to view your bookings.';
      this.loading = false;

      this.cdr.detectChanges();
      return;
    }

    this.bookingApi.getMyBookings(userId).subscribe({

      next: (response: any) => {

        console.log('My Bookings:', response);

        this.bookings = response;

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.log('Booking Error:', err);

        this.errorMessage = 'Unable to load your bookings.';

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

}