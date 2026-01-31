import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-cricinfo-test',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './cricinfo-test.html',
  styleUrl: './cricinfo-test.css',
})
export class CricinfotestComponent implements OnInit {
  matchId: string = '1513697';
  jsonData: any = null;
  loading = false;
  error: string | null = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchJson();
  }

  fetchJson(): void {
    this.loading = true;
    this.error = null;
    this.jsonData = null;

    // Use backend API to avoid CORS issues
    const url = `http://localhost:5000/api/cricinfo/${this.matchId}`;

    this.http.get(url).subscribe({
      next: (data) => {
        console.log('JSON fetched successfully:', data);
        this.jsonData = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching JSON:', err);
        this.error = `Failed to fetch match data: ${err.status} ${err.statusText}`;
        this.loading = false;
      },
    });
  }
}
