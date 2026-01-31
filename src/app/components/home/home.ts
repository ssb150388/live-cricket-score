import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatchService, Match, Ball, MatchBundleResponse } from '../../services/match';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { tap, catchError, map, shareReplay } from 'rxjs/operators';
import { NgZone } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  matchId: string = '1490236';
  match$: Observable<Match | null> | null = null;
  balls$: Observable<Ball[]> | null = null;
  private bundle$: Observable<MatchBundleResponse | null> | null = null;
  private loadingSubject = new BehaviorSubject<boolean>(false);
  loading$ = this.loadingSubject.asObservable();

  constructor(
    private matchService: MatchService,
    private ngZone: NgZone,
  ) {}

  searchMatch(): void {
    if (this.matchId.trim()) {
      this.loadingSubject.next(true);

      this.bundle$ = this.matchService.getMatchBundleById(this.matchId).pipe(
        tap(() => {
          this.ngZone.run(() => this.loadingSubject.next(false));
        }),
        catchError((err) => {
          console.error('Error loading match bundle:', err);
          this.loadingSubject.next(false);
          return of(null);
        }),
        shareReplay(1),
      );

      this.match$ = this.bundle$.pipe(
        map((bundle) => (bundle ? { ...bundle.match, centre: bundle.centre } : null)),
      );

      this.balls$ = this.bundle$.pipe(map((bundle) => (bundle ? bundle.balls : [])));
    }
  }
}
