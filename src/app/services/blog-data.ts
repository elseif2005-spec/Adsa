import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BlogResponse } from '../models/post';

@Injectable({ providedIn: 'root' })
export class BlogData {
  private http = inject(HttpClient);

  getData(): Observable<BlogResponse> {
    return this.http.get<BlogResponse>('data/posts.json');
  }
}
