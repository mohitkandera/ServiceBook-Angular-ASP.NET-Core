import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ServiceApi } from '../../services/service-api';
import { BookingApi } from '../../services/booking-api';

@Component({
  selector: 'app-booking-confirm',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './booking-confirm.html',
  styleUrl: './booking-confirm.css'
})
export class BookingConfirm implements OnInit {

  serviceId = 0;
  service: any = null;

  customerName = localStorage.getItem('userName') || '';
  customerEmail = localStorage.getItem('userEmail') || '';
  // customerNumber = localStorage.getItem('userNumber') || '';


  address = '';

  successMessage = '';
  errorMessage = '';
  isBooking = false;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private serviceApi: ServiceApi,
    private bookingApi: BookingApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.serviceId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadService();

  }

  // LOAD SERVICE
  loadService(): void {

    this.loading = true;

    console.log('Service ID:', this.serviceId);

    this.serviceApi.getServiceById(this.serviceId).subscribe({

      next: (response: any) => {

        console.log('Service Loaded:', response);

        this.service = response;

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.log('Service Loading Error:', err);

        this.errorMessage = 'Unable to load service details.';

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }


  // CONFIRM BOOKING
  confirmBooking(): void {

    const userId = Number(localStorage.getItem('userId'));

    if (!userId) {

      this.router.navigate(['/login']);

      return;

    }

    if (!this.address.trim()) {

      this.errorMessage = 'Please enter your complete address.';

      this.cdr.detectChanges();

      return;

    }

    this.isBooking = true;

    this.errorMessage = '';
    this.successMessage = '';

    const bookingData = {

      userId: userId,
      serviceId: this.serviceId,
      address: this.address

    };

    this.bookingApi.createBooking(bookingData).subscribe({

      next: (response: any) => {

        console.log('Booking Success:', response);

        this.isBooking = false;

        this.successMessage = 'Your booking has been confirmed!';

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.log('Booking Error:', err);

        this.isBooking = false;

        this.errorMessage = 'Booking failed. Please try again.';

        this.cdr.detectChanges();

      }

    });

  }

}