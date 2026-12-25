import { Component, OnInit ,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServiceApi } from '../../services/service-api';


@Component({
  selector: 'app-admin-services',
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-services.html',
  styleUrl: './admin-services.css'
})
export class AdminServices implements OnInit {

  services: any[] = [];

  serviceData: any = {
    name: '',
    description: '',
    price: 0,
    categoryId: 1,
    providerId: Number(localStorage.getItem('userId'))
  };

  categories = [
    { id: 1, name: 'Plumbing' },
    { id: 2, name: 'Electrical' },
    { id: 3, name: 'Cleaning' },
    { id: 4, name: 'AC Repair' },
    { id: 5, name: 'Painting' }
  ];

  isEditing = false;
  editingId = 0;

  successMessage = '';
  errorMessage = '';

  constructor(private serviceApi: ServiceApi,
              private cdr: ChangeDetectorRef
  ) {}

 ngOnInit(): void {
  console.log('Admin Services Component Loaded');

  this.loadServices();

  setTimeout(() => {
    console.log('Services after loading:', this.services);
  }, 2000);
}

  // Load All Services
loadServices(): void {

  this.serviceApi.getAllServices().subscribe({

    next: (response: any) => {

      this.services = [...response];

      console.log('Services loaded:', this.services);

      this.cdr.detectChanges();

    },

    error: (err: any) => {

      console.log('API Error:', err);
      this.errorMessage = 'Unable to load services.';

      this.cdr.detectChanges();

    }

  });

}

  // Add or Update Service
  saveService(): void {

    this.successMessage = '';
    this.errorMessage = '';

    if (
      !this.serviceData.name.trim() ||
      !this.serviceData.description.trim() ||
      this.serviceData.price <= 0
    ) {
      this.errorMessage = 'Please enter valid service details.';
      return;
    }

    if (this.isEditing) {

      const updatedData = {
        ...this.serviceData,
        id: this.editingId
      };

      this.serviceApi.updateService(this.editingId, updatedData)
        .subscribe({
          next: () => {
            this.successMessage = 'Service updated successfully!';
            this.resetForm();
            this.loadServices();
          },
          error: (err: any) => {
            console.log(err);
            this.errorMessage = 'Unable to update service.';
          }
        });

    } else {

      this.serviceApi.addService(this.serviceData).subscribe({
        next: () => {
          this.successMessage = 'Service added successfully!';
          this.resetForm();
          this.loadServices();
        },
        error: (err: any) => {
          console.log(err);
          this.errorMessage = 'Unable to add service.';
        }
      });

    }
  }

  // Edit Service
  editService(service: any): void {

    this.isEditing = true;
    this.editingId = service.id;

    this.serviceData = {
      name: service.name,
      description: service.description,
      price: service.price,
      categoryId: service.categoryId,
      providerId: service.providerId
    };

    this.successMessage = '';
    this.errorMessage = '';
  }

  // Delete Service
  deleteService(id: number): void {

    if (!confirm('Are you sure you want to delete this service?')) {
      return;
    }

    this.serviceApi.deleteService(id).subscribe({
      next: () => {
        this.successMessage = 'Service deleted successfully!';
        this.loadServices();
      },
      error: (err: any) => {
        console.log(err);
        this.errorMessage = 'Unable to delete service.';
      }
    });
  }

  // Reset Form
  resetForm(): void {

    this.serviceData = {
      name: '',
      description: '',
      price: 0,
      categoryId: 1,
      providerId: Number(localStorage.getItem('userId'))
    };

    this.isEditing = false;
    this.editingId = 0;
  }

}