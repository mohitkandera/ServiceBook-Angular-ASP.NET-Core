import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ServiceApi } from '../../services/service-api';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  services: any[] = [];
  loading = true;
  errorMessage = '';

  constructor(
    private serviceApi: ServiceApi,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {

    this.serviceApi.getAllServices().subscribe({

      next: (response: any) => {

        console.log('Home Services:', response);

        this.services = response;

        this.loading = false;

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.log('Home Service Error:', err);

        this.errorMessage = 'Unable to load services.';

        this.loading = false;

        this.cdr.detectChanges();

      }

    });

  }

}