import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { EventsComponent } from './pages/events/events';
import { SettingsComponent } from './pages/settings/settings';
import { AuthUsersComponent } from './pages/AuthUsers/AuthUsers';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'events', component: EventsComponent },
  { path: 'AuthUsers', component: AuthUsersComponent },
  { path: 'settings', component: SettingsComponent },
  {
    path: '',
    canActivate: [authGuard],
    component: AuthUsersComponent
  }
];
