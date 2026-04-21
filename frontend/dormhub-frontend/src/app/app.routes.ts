import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { ProductsComponent } from './pages/products/products';
import { RequestsComponent } from './pages/requests/requests';
import { authGuard } from './auth.guard';
import { ProfileComponent } from './pages/profile/profile';
import { RegisterComponent } from './pages/register/register';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'products',
    component: ProductsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'requests',
    component: RequestsComponent,
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard]
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'register',
    component: RegisterComponent
  }
];