import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FirebaseService } from '../../services/firebase';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private firebase: FirebaseService, private router: Router) {}

 async login() {
  this.error = '';
  try {
    await this.firebase.login(this.email, this.password);
    this.router.navigateByUrl('/');
  } catch (err: any) {
    this.error = 'Sorry, wrong email or password';
  }
}
}
