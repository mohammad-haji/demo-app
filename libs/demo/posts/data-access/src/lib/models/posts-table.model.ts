
import { Post } from './post.model';

export interface PostsStatePayload {

  posts: Post[];

  meta: {

    total: number;

    pageIndex: number;

    pageSize: number;

    sortField?: string;

    sortDirection?: 'asc' | 'desc' | '';

  };

  selectedPost: Post | null;

  loading: boolean;

  error: string | null;

  displayColumns: string[];

  totalItems: number;

}

