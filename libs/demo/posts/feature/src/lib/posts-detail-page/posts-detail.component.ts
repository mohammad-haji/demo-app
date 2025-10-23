import { PostsState, Post } from '@demo/posts-data-access';
import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'lib-posts-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, DatePipe, MatListModule, MatIconModule, MatButtonModule],
  templateUrl: './posts-detail.component.html',
  styleUrl: './posts-detail.component.scss',
})

export class PostsDetailComponent implements OnInit {
  private activatedRoute = inject(ActivatedRoute);
  private router = inject(Router)
  postsState = inject(PostsState);
  post = signal<Post | null>(null);

  ngOnInit() {
    const id = Number(this.activatedRoute.snapshot.paramMap.get('postId'));
    const found = this.postsState.state().posts.find(p => p.id === id) ?? null;
    this.post.set(found);
  }

  onBackClick(){
    this.router.navigate(['../'], {relativeTo: this.activatedRoute})
  }

}

