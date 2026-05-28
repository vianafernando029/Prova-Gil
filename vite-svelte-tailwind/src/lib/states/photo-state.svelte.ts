import { fetchPhotos } from '../api/photo.service';
import type { Photo } from '../models/photo.model';
import { randomInt } from '../utils/random';

export interface PostItem {
  photo: Photo;
  userIndex: number;
  likes: number;
  liked: boolean;
  comments: number;
}

class PhotoState {
  posts = $state<PostItem[]>([]);

  async load() {
    const photos = await fetchPhotos();
    this.posts = photos.map((photo, i) => ({
      photo,
      userIndex: i,
      likes: randomInt(5, 200),
      liked: false,
      comments: randomInt(10, 500),
    }));
  }

  toggleLike(photoId: string) {
    const post = this.posts.find(p => p.photo.id === photoId);
    if (!post) return;
    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;
  }
}

export const photoState = new PhotoState();
