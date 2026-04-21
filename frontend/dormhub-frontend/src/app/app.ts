import { Component } from '@angular/core';
import { RouterOutlet, RouterModule  } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule], // 🔥 ВОТ ЭТО КЛЮЧ
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private router: Router) {}
  logout() {
  localStorage.removeItem('access');
  localStorage.removeItem('refresh');
  localStorage.removeItem('username');

  this.router.navigate(['/login']);
}
  getUsername() {
    return localStorage.getItem('username');
  }
}