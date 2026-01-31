import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { MatchDetailsComponent } from './components/match-details/match-details';
import { CricinfotestComponent } from './components/cricinfo-test/cricinfo-test';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'match-details/:id', component: MatchDetailsComponent },
  { path: 'cricinfo-test', component: CricinfotestComponent },
];
