import { Routes } from '@angular/router';

import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';

import { ForgotPasswordPage } from './pages/auth/forgot-password-page/forgot-password-page';
import { LoginPage } from './pages/auth/login-page/login-page';
import { RegisterPage } from './pages/auth/register-page/register-page';

import { authGuard } from './guards/auth.guard';

import { DashboardPage } from './pages/dashboard/dashboard-page/dashboard-page';
import { ComponentLibraryPage } from './pages/dashboard/component-library-page/component-library-page';
import { ContactFormPage } from './pages/dashboard/contact-form-page/contact-form-page';
import { SettingsPage } from './pages/dashboard/settings-page/settings-page';
import { CustomersPage } from './pages/dashboard/customers-page/customers-page';
import { ContractsPage } from './pages/dashboard/contracts-page/contracts-page';

export const routes: Routes = [
  // Root redirect
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full',
  },

  // Auth Routes
  {
    path: 'auth',
    component: AuthLayout,
    children: [
      {
        path: 'login',
        component: LoginPage,
      },
      {
        path: 'registrierung',
        component: RegisterPage,
      },
      {
        path: 'passwort-vergessen',
        component: ForgotPasswordPage,
      },
    ],
  },

  // Protected Dashboard Routes
  {
    path: 'dashboard',
    component: DashboardLayout,
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    children: [
      {
        path: '',
        component: DashboardPage,
      },
      {
        path: 'component-library',
        component: ComponentLibraryPage,
      },
      {
        path: 'kunden',
        component: CustomersPage,
      },
      {
        path: 'vertraege',
        component: ContractsPage,
      },
      {
        path: 'kontaktformular',
        component: ContactFormPage,
      },
      {
        path: 'einstellungen',
        component: SettingsPage,
      },
    ],
  },

  // Fallback
  {
    path: '**',
    redirectTo: 'auth/login',
  },
];
