import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatchService, Match, Ball } from '../../services/match';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { switchMap, startWith, catchError, finalize, tap } from 'rxjs/operators';
import { NgZone } from '@angular/core';

@Component({
  selector: 'app-match-details',
  imports: [CommonModule],
  templateUrl: './match-details.html',
  styleUrl: './match-details.css',
})
export class MatchDetailsComponent implements OnInit {
  match$!: Observable<Match | null>;
  balls$!: Observable<Ball[]>;
  private loadingSubject = new BehaviorSubject<boolean>(true);
  loading$ = this.loadingSubject.asObservable();
  error$!: Observable<string | null>;

  constructor(
    private matchService: MatchService,
    private route: ActivatedRoute,
    private ngZone: NgZone,
  ) {}

  ngOnInit(): void {
    this.error$ = of(null);

    this.match$ = this.route.paramMap.pipe(
      switchMap((paramMap) => {
        this.loadingSubject.next(true);
        const matchId = paramMap.get('id');
        return this.matchService.getMatchDetailsById(matchId!);
      }),
      tap(() => {
        this.ngZone.run(() => this.loadingSubject.next(false));
      }),
      startWith(null),
      catchError((err) => {
        console.error('Error loading match:', err);
        this.loadingSubject.next(false);
        return of(null);
      }),
    );

    this.balls$ = this.route.paramMap.pipe(
      switchMap((paramMap) => {
        const matchId = paramMap.get('id');
        return this.matchService.getBallsById(matchId!).pipe(
          tap((data) => {
            this.ngZone.run(() => this.loadingSubject.next(false));
          }),
          catchError((err) => {
            console.error('Error loading balls:', err);
            this.loadingSubject.next(false);
            return of([]);
          }),
        );
      }),
    );
  }
}
