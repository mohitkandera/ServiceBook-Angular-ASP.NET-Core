import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  fullName = '';
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';
  confirmPassword = '';

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  onRegister(form: NgForm) {
    console.log('Register button clicked ');

    this.errorMessage = '';
    this.successMessage = '';

    if (form.invalid) {
      this.errorMessage = 'Please fill all required fields.';
      return;
    }
    // if(this.password !== this.confirmPassword){
    //   this.errorMessage = 'Passwords do not match . ';
    //   return ;
    // }

    const registerData = {
      name: this.fullName,
      email: this.email,
      password: this.password
    };
    console.log('Register Data : ', registerData);

    this.auth.register(registerData).subscribe({

      next: (response) => {
        this.successMessage = response.message || 'Registration successful!';

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1000);
      },

      error: (err) => {
        console.log('Register Error :', err);
        console.log('Backend Message:', err.error);

        alert(JSON.stringify(err.error));
        this.errorMessage = 'Registration failed. Please try again.';
        console.log(err);
      }

    });
  }
}