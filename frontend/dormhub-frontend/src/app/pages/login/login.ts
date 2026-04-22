import { Component } from '@angular/core';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(private api: ApiService, private router: Router) {}

  login() {
  this.api.login({
    username: this.username,
    password: this.password
  }).subscribe((res: any) => {

    localStorage.setItem('access', res.access);
    localStorage.setItem('refresh', res.refresh);

    localStorage.setItem('username', this.username);

    this.router.navigate(['/products']);
  });
}
  
}