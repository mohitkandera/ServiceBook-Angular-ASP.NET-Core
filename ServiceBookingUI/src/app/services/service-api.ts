import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServiceApi {

  private apiUrl = 'https://servicebook-angular-asp-net-core.onrender.com/api/Services';

  constructor(private http: HttpClient) {}

  // Get All Services
  getAllServices(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  // Get Service By ID
  getServiceById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // Add New Service
  addService(data: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, data);
  }

  // Update Service
  updateService(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data);
  }

  // Delete Service
  deleteService(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

}