import { Component, OnInit ,ChangeDetectorRef} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ServiceApi } from '../../services/service-api';

@Component({
  selector: 'app-services',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services implements OnInit {

  searchText = '';

  services: any[] = [];
  filteredServices: any[] = [];

  errorMessage = '';

  constructor(private serviceApi: ServiceApi,
             private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadServices();
  }

  // Load services from database
loadServices() {
  console.log('Loading Services...');

  this.serviceApi.getAllServices().subscribe({
    next: (response: any) => {

      console.log('Services Loaded:', response);

      this.services = response.map((service: any) => ({
        ...service,
        icon: this.getServiceIcon(service.name)
      }));

      this.filteredServices = [...this.services];

      // Refresh ke baad UI update karne ke liye
      this.cdr.detectChanges();

      console.log('Filtered Services:', this.filteredServices);
    },

    error: (error: any) => {
      console.log('Services Loading Error:', error);
      this.errorMessage = 'Unable to load services.';
      this.cdr.detectChanges();
    }
  });
}
  // Service icons
  getServiceIcon(name: string): string {

    const serviceName = name.toLowerCase();

    if (serviceName.includes('pipe')) return '🔧';
    if (serviceName.includes('plumbing')) return '🔧';
    if (serviceName.includes('electrical')) return '💡';
    if (serviceName.includes('cleaning')) return '🧹';
    if (serviceName.includes('ac')) return '❄️';
    if (serviceName.includes('painting')) return '🎨';

    return '🛠️';
  }

  // Search services
  searchServices() {

    const search = this.searchText.toLowerCase().trim();

    this.filteredServices = this.services.filter(service =>
      service.name.toLowerCase().includes(search) ||
      service.description.toLowerCase().includes(search)
    );

  }
}