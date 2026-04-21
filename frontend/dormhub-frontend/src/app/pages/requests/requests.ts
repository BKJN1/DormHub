import { Component, OnInit } from '@angular/core';
import { NgClass, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [CommonModule, NgClass, FormsModule],
  templateUrl: './requests.html',
  styleUrl: './requests.css',
})
export class RequestsComponent implements OnInit {

  requests: any[] = [];

  title: string = '';
  description: string = '';

  editingId: number | null = null; // ✅ ВНЕ функций
  currentUser = '';
  filter: string = 'all';

  constructor(private api: ApiService, private cd: ChangeDetectorRef) { }

  ngOnInit() {
    this.currentUser = localStorage.getItem('username') || '';
    this.loadRequests();
  }

  // 🔥 LOAD
  loadRequests() {
    this.api.getRequests().subscribe((data: any) => {

      // 🔥 СОРТИРОВКА
      this.requests = data.sort((a: any, b: any) => {
        return Number(b.is_active) - Number(a.is_active);
      });

      this.cd.detectChanges();
    });
  }

  // 🔥 CREATE + UPDATE
  createRequest() {
    const data = {
      title: this.title,
      description: this.description
    };

    if (this.editingId !== null) {
      // UPDATE
      this.api.updateRequest(this.editingId, data).subscribe(() => {
        this.resetForm();
        this.loadRequests();
      });
    } else {
      // CREATE
      this.api.createRequest(data).subscribe(() => {
        this.resetForm();
        this.loadRequests();
      });
    }
  }

  // 🔥 EDIT
  editRequest(r: any) {
    this.title = r.title;
    this.description = r.description;
    this.editingId = r.id;
  }

  // 🔥 DELETE
  deleteRequest(id: number) {
    if (confirm('Delete this request?')) {
      this.api.deleteRequest(id).subscribe(() => {
        this.loadRequests();
      });
    }
  }

  // 🔥 RESET
  resetForm() {
    this.title = '';
    this.description = '';
    this.editingId = null;
  }

  // 🔥 ACCEPT
  accept(id: number) {
    this.api.acceptRequest(id).subscribe(() => {
      this.loadRequests();
    });
  }

  // 🔥 CONTACT
  showContact(request: any) {
    alert(`Telegram: @${request.owner}`);
  }

  // 🔥 FILTER

get filteredRequests() {

  // 🔥 сначала сортировка (active сверху)
  let sorted = [...this.requests].sort((a, b) => {
    return (b.is_active ? 1 : 0) - (a.is_active ? 1 : 0);
  });

  if (this.filter === 'my') {
    return sorted.filter(
      r => r.owner === this.currentUser
    );
  }

  if (this.filter === 'others') {
    return sorted.filter(
      r => r.owner !== this.currentUser
    );
  }

  if (this.filter === 'active') {
    return sorted.filter(r => r.is_active);
  }

  if (this.filter === 'accepted') {
    return sorted.filter(r => !r.is_active);
  }

  return sorted; // all
}
  
  selectedRequest: any = null;
  showModal: boolean = false;

  openContact(request: any) {
    this.selectedRequest = request;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
}