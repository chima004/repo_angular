import { Routes } from '@angular/router';
import { Profile } from './Components/profile/profile';
import { ConferenceList } from './Components/conference-list/conference-list';
import { Friends } from './Components/friends/friends';
import { Notifications } from './Components/notifications/notifications';
import { ErrorPage } from './Components/error-page/error-page';

export const routes: Routes = [
  { path: '', redirectTo: 'conflist', pathMatch: 'full' },
  { path: 'conflist', component: ConferenceList },
  { path: 'profile', component: Profile },
  { path: 'friends', component: Friends },
  { path: 'notifications', component: Notifications },
  { path: '**', component: ErrorPage },
];
