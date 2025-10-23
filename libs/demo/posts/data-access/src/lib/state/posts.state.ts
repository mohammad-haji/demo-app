import { Injectable, inject, signal, computed } from '@angular/core';
import { PostsApi, PostsQueryParams } from '../services';
import { PostsStatePayload, Post } from '../models';

@Injectable({ providedIn: 'root' })

export class PostsState {
  private postApi = inject(PostsApi);
  private queryParams = signal<PostsQueryParams>({ pageIndex: 0, pageSize: 10, sortField: '', sortDirection: '' });
  private selectedPost = signal<Post | null>(null);
  private loading = signal(true);
  private error = signal<string | null>(null);
  private postsData = signal<Post[]>([]);
  private displayColumns = signal<string[]>(['id', 'title', 'content', 'author']);
  private totalItems = signal<number>(0);

  constructor() {
    this.init()
  }


  readonly state = computed<PostsStatePayload>(() => ({
    posts: this.postsData(),
    meta: { ...this.queryParams(), total: this.postsData().length },
    selectedPost: this.selectedPost(),
    loading: this.loading(),
    error: this.error(),
    displayColumns: this.displayColumns(),
    totalItems: this.totalItems()
  }));

  private init(){
    this.loadPosts()
  }

  private loadPosts() {
    this.loading.set(true);
    this.error.set(null);
    this.postApi.getPosts(this.queryParams().pageIndex,this.queryParams().pageSize,this.queryParams().sortField,this.queryParams().sortDirection).subscribe({
      next: (res) => {
        this.postsData.set(res.posts);
        this.totalItems.set(res.totalItems);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err.message || 'Error loading posts');
        this.reset();
      }
    });
  }

  private reset(){
    this.postsData.set([]);
    this.totalItems.set(0)
    this.loading.set(false);
  }

  setPage(pageIndex: number, pageSize: number) {
    this.queryParams.set({ ...this.queryParams(), pageIndex, pageSize });
    this.loadPosts();
  }

  setSort(sortField: string, sortDirection: 'asc' | 'desc' | '') {
    this.queryParams.set({ ...this.queryParams(), sortField, sortDirection });
    this.loadPosts();
  }

  selectPost(post: Post) {
    this.selectedPost.set(post);
  }

  reload() {
    this.loadPosts();
  }

}

