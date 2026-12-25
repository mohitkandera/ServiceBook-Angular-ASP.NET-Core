
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { ServiceApi } from '../../services/service-api';
import { BookingApi } from '../../services/booking-api';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-service-details',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './service-details.html',
  styleUrl: './service-details.css'
})
export class ServiceDetails implements OnInit {

  localStorageName = localStorage.getItem('userName') || '';
  localStorageEmail = localStorage.getItem('userEmail') || '';

  serviceId: number = 0;
  service: any = null;

  address = '';

  showBookingForm = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private serviceApi: ServiceApi,
    private bookingApi: BookingApi,
      private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.serviceId = Number(this.route.snapshot.paramMap.get('id'));

    this.loadServiceDetails();
  }

loadServiceDetails(): void {
  this.serviceApi.getServiceById(this.serviceId).subscribe({
    next: (response: any) => {

      console.log('API Response:', response);

      this.service = response;

      console.log('Service Assigned:', this.service);

      this.cdr.detectChanges();
    },
    error: (err) => {
      console.log('Error:', err);
    }
  });
}
  getServiceIcon(name: string): string {

    const serviceName = name.toLowerCase();

    if (serviceName.includes('pipe')) return '🔧';
    if (serviceName.includes('electrical')) return '💡';
    if (serviceName.includes('cleaning')) return '🧹';
    if (serviceName.includes('ac')) return '❄️';
    if (serviceName.includes('painting')) return '🎨';

    return '🛠️';
  }

  openBookingForm(): void {
    console.log('Booking button clicked');
    
    this.showBookingForm = true;
    this.successMessage = '';
    this.errorMessage = '';
  }

  confirmBooking(): void {

    const userId = Number(localStorage.getItem('userId'));

    if (!userId) {
      this.errorMessage = 'Please login before booking.';
      return;
    }

    if (!this.address.trim()) {
      this.errorMessage = 'Please enter your address.';
      return;
    }

    const bookingData = {
      userId: userId,
      serviceId: this.serviceId,
      address: this.address
    };

    this.bookingApi.createBooking(bookingData).subscribe({

      next: (response: any) => {

        console.log('Booking Response:', response);

        this.successMessage = 'Booking successful!';
        this.showBookingForm = false;
        this.address = '';

      },

      error: (err) => {

        console.log('Booking Error:', err);

        this.errorMessage = 'Booking failed. Please try again.';

      }

    });

  }

}