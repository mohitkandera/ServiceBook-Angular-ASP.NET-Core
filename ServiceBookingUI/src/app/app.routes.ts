import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { Services } from './pages/services/services';
import { ServiceDetails } from './pages/service-details/service-details';
import { Register } from './pages/register/register';
import { BookingConfirm } from './pages/booking-confirm/booking-confirm';
import { MyBookings } from './pages/my-bookings/my-bookings';
import { AdminBookings } from './pages/admin-bookings/admin-bookings';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { adminGuard } from './guards/admin-guard';
import { AdminServices } from './pages/admin-services/admin-services';


export const routes: Routes = [
  { path: '', component: Home },
  { path: 'services', component: Services },
  { path: 'service-details/:id', component: ServiceDetails },
  { path: 'register', component: Register },
   { path: 'login', component: Login },
   { path: 'booking-confirm/:id', component: BookingConfirm },
   { path: 'my-bookings', component: MyBookings },
   { path: 'admin-bookings', component: AdminBookings, canActivate:[adminGuard] },
   { path: 'admin-dashboard', component: AdminDashboard, canActivate:[adminGuard] },
   { path: 'admin-services', component: AdminServices, canActivate: [adminGuard] },
  { path: '**', redirectTo: '' },
 
];