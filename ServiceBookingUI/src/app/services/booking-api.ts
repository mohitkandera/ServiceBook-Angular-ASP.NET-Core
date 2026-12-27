import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingApi {

  private apiUrl = 'https://servicebook-angular-asp-net-core.onrender.com/api/Bookings';

  constructor(private http: HttpClient) {}

  createBooking(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  getAllBookings(): Observable<any> {
    return this.http.get(this.apiUrl);
  }

  getBookingById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  getMyBookings(userId: number): Observable<any> {
  return this.http.get(`${this.apiUrl}/user/${userId}`);
  }


  updateBookingStatus(id: number, status: string): Observable<any> {
  return this.http.put(
    `${this.apiUrl}/${id}/status`,
    status,
    { headers: { 'Content-Type': 'application/json' } }
  );
}
}