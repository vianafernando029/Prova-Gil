import { API_URLS } from './urls';
import type { Photo } from '../models/photo.model';

export async function fetchPhotos(): Promise<Photo[]> {
  const response = await fetch(API_URLS.PHOTOS);
  const data: Photo[] = await response.json();
  return data;
}
