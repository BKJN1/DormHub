import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit {

  username = '';
  email = '';
  oldUsername = '';
  oldEmail = '';

  editMode = false; // 🔥 режим редактирования

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.loadProfile();
    setTimeout(() => {
      this.loadProfile();
    }, 100);
  }

  loadProfile() {
    this.api.getProfile().subscribe({
      next: (data: any) => {
        console.log('PROFILE DATA:', data);

        this.username = data.username;
        this.email = data.email;

        this.cdr.detectChanges(); // 🔥 ВОТ ЭТО ФИКСИТ ВСЁ
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  saveProfile() {
  this.api.updateProfile({
    username: this.username,
    email: this.email
  }).subscribe({
    next: (res: any) => {

      // 🔥 ВАЖНО — обновляем localStorage
      localStorage.setItem('username', this.username);

      alert('Saved ✅');
      this.editMode = false;

    },
    error: (err) => {
      console.log(err);
      alert('Error ❌');
    }
  });
}

  enableEdit() {
    this.oldUsername = this.username;
    this.oldEmail = this.email;
    this.editMode = true;
  }

  cancelEdit() {
    this.username = this.oldUsername;
    this.email = this.oldEmail;
    this.editMode = false;
  }
}