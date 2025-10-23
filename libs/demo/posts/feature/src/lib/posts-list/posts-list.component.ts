import { Post, PostsState } from '@demo/posts-data-access';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DataTableComponent } from '@demo/shared-ui';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'lib-posts-list',
  standalone: true,
  imports: [CommonModule, RouterModule, DataTableComponent, MatIconModule, MatButtonModule, MatTooltipModule],
  templateUrl: './posts-list.component.html'
})

export class PostsListComponent {
  postsState = inject(PostsState);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  state = this.postsState.state;

  onTableChanged(event: { pageIndex: number; pageSize: number; sortField: string; sortDirection: 'asc' | 'desc' | '' }) {
    this.postsState.setPage(event.pageIndex, event.pageSize);
    this.postsState.setSort(event.sortField, event.sortDirection);
  }

  onRowClick(event: Post) {
    this.postsState.selectPost(event);
    this.router.navigate([`../${event.id}/details`], { relativeTo: this.activatedRoute });
  }

  onAddClick(){
    this.router.navigate([`../add`], { relativeTo: this.activatedRoute });
  }

}

