import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { MatchDetailsComponent } from './components/match-details/match-details';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'match-details/:id', component: MatchDetailsComponent },
];
