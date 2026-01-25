import { Component, OnInit, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatchService, Ball } from '../../services/match';
import { Observable } from 'rxjs';
import { switchMap, catchError, finalize } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-match-commentary',
  imports: [CommonModule],
  templateUrl: './match-commentary.html',
  styleUrl: './match-commentary.css',
})
export class MatchCommentaryComponent implements OnInit {
  balls$!: Observable<Ball[]>;
  loading = false;

  constructor(
    private matchService: MatchService,
    private route: ActivatedRoute,
    private ngZone: NgZone,
  ) {}

  ngOnInit(): void {
    this.balls$ = this.route.paramMap.pipe(
      switchMap((paramMap) => {
        const matchId = paramMap.get('id');
        this.ngZone.run(() => (this.loading = true));
        return this.matchService
          .getBallsById(matchId!)
          .pipe(finalize(() => this.ngZone.run(() => (this.loading = false))));
      }),
      catchError((err) => {
        console.error('Error loading balls:', err);
        this.ngZone.run(() => (this.loading = false));
        return of([]);
      }),
    );

    this.balls$.subscribe((data) => {
      console.log('Balls data:', data);
    });
  }
}
