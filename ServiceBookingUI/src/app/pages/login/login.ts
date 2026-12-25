import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';
  rememberMe = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  onLogin(form: NgForm) {

    this.errorMessage = '';
    this.successMessage = '';

    if (form.invalid) {
      this.errorMessage = 'Please enter valid email and password.';
      return;
    }

    const loginData = {
      email: this.email,
      password: this.password
    };

    this.auth.login(loginData).subscribe({

     next: (response: any) => {

  this.successMessage = response.message || 'Login successful!';

  localStorage.setItem('user', JSON.stringify(response));

  localStorage.setItem('userId', response.id);
  localStorage.setItem('userName', response.name);
  localStorage.setItem('userEmail', response.email);
  localStorage.setItem('userRole', response.role);

  console.log('Logged In Role:', response.role);

  setTimeout(() => {

    if (response.role?.toLowerCase() === 'admin') {

      this.router.navigate(['/admin-dashboard']);

    } else {

      this.router.navigate(['/services']);

    }

  }, 1000);

},

      error: (error) => {

        if (error.status === 401) {
          this.errorMessage = 'Invalid email or password.';
        } else {
          this.errorMessage = 'Something went wrong. Please try again.';
          console.log(error);
        }

      }

    });
  }
}