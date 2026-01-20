

import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection, inject } from '@angular/core';
import { provideRouter, withHashLocation, Routes, CanActivateFn, Router } from '@angular/router';
import { AppComponent } from './src/app.component';
import { DashboardComponent } from './src/components/dashboard.component';
import { SalesComponent } from './src/components/sales.component';
import { InventoryComponent } from './src/components/inventory.component';
import { SettingsComponent } from './src/components/settings.component';
import { PurchasesComponent } from './src/components/purchases.component';
import { MaintenanceComponent } from './src/components/maintenance.component';
import { SuppliersComponent } from './src/components/suppliers.component';
import { CustomersComponent } from './src/components/customers.component';
import { CategoriesComponent } from './src/components/categories.component';
import { ReportsComponent } from './src/components/reports.component';
import { InvoicesComponent } from './src/components/invoices.component';
import { ExpensesComponent } from './src/components/expenses.component';
import { LoginComponent } from './src/components/login.component';
import { StoreService } from './src/services/store.service';

const authGuard: CanActivateFn = (route, state) => {
  const store = inject(StoreService);
  const router = inject(Router);
  
  if (store.isLoggedIn()) {
    return true;
  }
  
  return router.createUrlTree(['/login']);
};

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'sales', component: SalesComponent, canActivate: [authGuard] },
  { path: 'purchases', component: PurchasesComponent, canActivate: [authGuard] },
  { path: 'maintenance', component: MaintenanceComponent, canActivate: [authGuard] },
  { path: 'inventory', component: InventoryComponent, canActivate: [authGuard] },
  { path: 'suppliers', component: SuppliersComponent, canActivate: [authGuard] },
  { path: 'customers', component: CustomersComponent, canActivate: [authGuard] },
  { path: 'categories', component: CategoriesComponent, canActivate: [authGuard] },
  { path: 'reports', component: ReportsComponent, canActivate: [authGuard] },
  { path: 'invoices', component: InvoicesComponent, canActivate: [authGuard] },
  { path: 'expenses', component: ExpensesComponent, canActivate: [authGuard] },
  { path: 'settings', component: SettingsComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withHashLocation())
  ]
}).catch(err => console.error(err));

// AI Studio always uses an `index.tsx` file for all project types.
