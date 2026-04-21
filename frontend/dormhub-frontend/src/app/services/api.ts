import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://127.0.0.1:8000/api/';

  constructor(private http: HttpClient) { }

  login(data: any) {
  return this.http.post('http://127.0.0.1:8000/api/token/', data);
}

  register(data: any) {
    return this.http.post(this.baseUrl + 'register/', data);
  }

  getHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
    };
  }


  getProducts() {
    return this.http.get(this.baseUrl + 'products/');
  }

  createProduct(data: any) {
    return this.http.post(this.baseUrl + 'products/', data, this.getHeaders());
  }

  getRequests() {
    return this.http.get(this.baseUrl + 'requests/');
  }

  createRequest(data: any) {
    return this.http.post(this.baseUrl + 'requests/', data, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    });
  }

  getCategories() {
  return this.http.get(this.baseUrl + 'categories/');
}

  acceptRequest(id: number) {
    return this.http.post(this.baseUrl + `requests/${id}/accept/`, {}, {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token')
      }
    });
  }
  deleteProduct(id: number) {
    return this.http.delete(this.baseUrl + 'products/' + id + '/', this.getHeaders());
  }

  updateProduct(id: number, data: any) {
    return this.http.put(this.baseUrl + 'products/' + id + '/', data, this.getHeaders());
  }

  getProfile() {
    return this.http.get(this.baseUrl + 'profile/', this.getHeaders());
  }

  updateProfile(data: any) {
    return this.http.put(this.baseUrl + 'profile/', data, this.getHeaders());
  }

  updateRequest(id: number, data: any) {
    return this.http.put(this.baseUrl + 'requests/' + id + '/', data, this.getHeaders());
  }

  deleteRequest(id: number) {
    return this.http.delete(this.baseUrl + 'requests/' + id + '/', this.getHeaders());
  }

}
