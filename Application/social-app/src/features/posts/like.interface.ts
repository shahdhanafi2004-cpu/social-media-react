export interface LikeResponse {
  success: boolean
  message: string
  data: {
    liked: boolean
    likesCount: number
    post: Post
  }
}

export interface Post {
  _id: string;
  body: string;
  image?: string;
  createdAt: string;
  commentsCount?: number;
  likes?: string[]
  likesCount?: number
  user: {
    _id: string;
    name: string;
    photo: string;
    
  };
}

export interface PostsRes {
  message: string;
  data: {
    posts: Post[];
  };
}