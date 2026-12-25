import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookingApi } from '../../services/booking-api';
import { ServiceApi } from '../../services/service-api';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {

  bookings: any[] = [];
  services: any[] = [];

  totalBookings = 0;
  totalServices = 0;
  totalCustomers = 0;
  pendingBookings = 0;

  loading = true;

  constructor(
    private bookingApi: BookingApi,
    private serviceApi: ServiceApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {

    // Load All Bookings
    this.bookingApi.getAllBookings().subscribe({

      next: (response: any) => {

        console.log('Bookings Loaded:', response);

        this.bookings = response;

        this.totalBookings = response.length;

        this.pendingBookings = response.filter(
          (b: any) =>
            b.status?.toLowerCase() === 'pending'
        ).length;

        this.totalCustomers = new Set(
          response.map((b: any) => b.userId)
        ).size;

        this.loading = false;

        this.cdr.detectChanges();
      },

      error: (err: any) => {

        console.log('Booking Error:', err);

        this.loading = false;

        this.cdr.detectChanges();
      }

    });


    // Load All Services
    this.serviceApi.getAllServices().subscribe({

      next: (response: any) => {

        console.log('Services Loaded:', response);

        this.services = response;

        this.totalServices = response.length;

        this.cdr.detectChanges();
      },

      error: (err: any) => {

        console.log('Service Error:', err);

        this.cdr.detectChanges();
      }

    });

  }

}