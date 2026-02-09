import { HttpClient } from '@angular/common/http';

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';

@Component({
  selector: 'app-root',
  imports: [BsDropdownModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = 'App de citas';
  users: any;
  
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}
  
  ngOnInit(): void {
    this.http.get('http://localhost:5000/api/users').subscribe({
      next: response => {
        this.users = response,
        this.cdr.detectChanges();
      },
      error: error => console.log(error),
      complete: () => console.log('Request has completed')
      
    }); 
  }

    


  
}
