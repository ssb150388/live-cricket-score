import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Ball {
  ball_number: number;
  over?: string;
  runs?: number;
  wicket?: boolean;
  commentary?: string;
  players?: string;
  event?: string;
}

export interface BattingCard {
  balls: string | number;
  dismissal: string;
  name: string;
  notout?: boolean;
  runs: number;
  strike_rate: string;
}

export interface BowlingCard {
  econ: string;
  maidens: number;
  name: string;
  overs: string;
  runs: number | null;
  wickets: number;
}

export interface Match {
  id?: string;
  description: string;
  type: string;
  type_international: string;
  ground: string;
  status: 'current' | 'completed' | 'upcoming';
  result?: string;
  centre?: {
    batting: BattingCard[];
    bowling: BowlingCard[];
  };
}

interface BallsResponse {
  balls: Ball[];
  match: Match;
  success: boolean;
  total_balls: number;
}

@Injectable({
  providedIn: 'root',
})
export class MatchService {
  private apiUrl = 'http://localhost:5000/api/match';

  constructor(private http: HttpClient) {}

  getMatchDetails(): Observable<Match> {
    return this.getMatchDetailsById('1490236');
  }

  getMatchDetailsById(matchId: string): Observable<Match> {
    return this.http.get<Match>(`${this.apiUrl}/${matchId}/summary`);
  }

  getBalls(): Observable<Ball[]> {
    return this.getBallsById('1490236');
  }

  getBallsById(matchId: string): Observable<Ball[]> {
    return this.http
      .get<BallsResponse>(`${this.apiUrl}/${matchId}/commentary`)
      .pipe(map((response) => response.balls));
  }
}
