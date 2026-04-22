import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, CommonModule], 
  templateUrl: './products.html',
  styleUrl: './products.css'
})

export class ProductsComponent implements OnInit {

  products: any[] = [];

  title = '';
  description = '';
  price = 0;
  categories: any[] = [];
  category: number | null = null;
  editingId: number | null = null;

  constructor(private api: ApiService, private cd: ChangeDetectorRef) { }

  currentUser = '';

  ngOnInit() {
    this.currentUser = localStorage.getItem('username') || '';
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts() {
    this.api.getProducts().subscribe((data: any) => {
      this.products = data;
      this.cd.detectChanges(); 
    });
  }

  loadCategories() {
    this.api.getCategories().subscribe((data: any) => {
      this.categories = data;
      this.cd.detectChanges();
    });
  }

  saveProduct() {
    const product = {
      title: this.title,
      description: this.description,
      price: this.price,
      category: this.category
    };

    if (this.editingId) {
      this.api.updateProduct(this.editingId, product).subscribe({
        next: () => {
          this.resetForm();
          this.loadProducts();
        },
        error: (err) => {
          console.log(err);
          alert("Failed to update product");
        }
      });
    } else {
      this.api.createProduct(product).subscribe({
        next: () => {
          this.resetForm();
          this.loadProducts();
        },
        error: (err) => {
          console.log(err);
          alert("Failed to create product");
        }
      });
    }
  }
  editProduct(p: any) {
    this.title = p.title;
    this.description = p.description;
    this.price = p.price;
    this.editingId = p.id;
  }
  resetForm() {
    this.title = '';
    this.description = '';
    this.price = 0;
    this.editingId = null;
  }

  deleteProduct(id: number) {
    this.api.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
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

  filter: string = 'all';

  get filteredProducts() {

    if (this.filter === 'my') {
      return this.products.filter(
        p => p.owner === this.currentUser
      );
    }

    if (this.filter === 'others') {
      return this.products.filter(
        p => p.owner !== this.currentUser
      );
    }

    return this.products; 
  }

}