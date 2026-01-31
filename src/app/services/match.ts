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
  pre_text?: string;
  post_text?: string;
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
  status: string;
  result?: string;
  current_summary?: string;
  current_summary_abbreviation?: string;
  centre?: {
    batting: BattingCard[];
    bowling: BowlingCard[];
  };
}

export interface MatchBundleResponse {
  balls: Ball[];
  centre: {
    batting: BattingCard[];
    bowling: BowlingCard[];
  };
  match: Match;
  success: boolean;
  total_balls: number;
}

@Injectable({
  providedIn: 'root',
})
export class MatchService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  getMatchDetailsById(matchId: string): Observable<Match> {
    return this.getMatchBundleById(matchId).pipe(map((response) => response.match));
  }

  getBallsById(matchId: string): Observable<Ball[]> {
    return this.getMatchBundleById(matchId).pipe(map((response) => response.balls));
  }

  getMatchBundleById(matchId: string): Observable<MatchBundleResponse> {
    return this.http.get<MatchBundleResponse>(`${this.apiUrl}/match/${matchId}`);
  }
}
