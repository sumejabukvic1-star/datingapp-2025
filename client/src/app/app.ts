import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';


@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // ✅ Correct (plural)

})
export class App implements OnInit {
  private http = inject(HttpClient);
  protected readonly title = 'Dating app';

  ngOnInit(): void {
    this.http.get('https://localhost:5001/api/members').subscribe({
      next: response => console.log(),
      error: error => console.log(error),
      complete: () => console.log ('Completed the http request')
      
    })
  }
}
