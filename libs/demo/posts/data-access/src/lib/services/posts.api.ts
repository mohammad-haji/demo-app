import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Post } from '../models/post.model';

export interface PostsQueryParams {
  pageIndex: number;
  pageSize: number;
  sortField?: string;
  sortDirection?: 'asc' | 'desc' | '';
}

@Injectable({ providedIn: 'root' })
export class PostsApi {

  getPosts(pageIndex = 0, pageSize = 10, sortField = '', sortDirection: 'asc' | 'desc' | '' = ''): Observable<{ posts: Post[], totalItems: number }> {
    const allPosts: Post[] = Array.from({ length: 1000 }).map((_, i) => ({
      id: i + 1,
      title: `Post ${i + 1}`,
      content: `Content of post ${i + 1}`,
      author: `Author ${i + 1}`,
      createdAt: new Date().toISOString()
    }));

    const start = pageIndex * pageSize;
    const paginated = allPosts.slice(start, start + pageSize);
    const randomFail = Math.random() < 0.05;
    if (randomFail) {
      return throwError(() => new Error('Failed to fetch posts')).pipe(delay(500));
    }
    return of({ posts: paginated, totalItems: allPosts.length }).pipe(delay(500));
  }

}

