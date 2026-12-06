// маршруты: профиль и редактирование

import { Routes } from '@angular/router';
import { ProfileEditComponent } from './components/profile-edit/profile-edit.component';
import { ProfileViewComponent } from './components/profile-view/profile-view.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'profile' },
  { path: 'profile', component: ProfileViewComponent, title: 'Профиль пользователя' },
  { path: 'profile/edit', component: ProfileEditComponent, title: 'Редактирование профиля' },
  { path: '**', redirectTo: 'profile' }
];
