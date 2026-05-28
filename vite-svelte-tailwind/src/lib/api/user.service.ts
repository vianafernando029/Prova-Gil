import { API_URLS } from './urls';
import type { UserResponse, User } from '../models/user.model';

export async function fetchUsers(): Promise<User[]> {
  const response = await fetch(API_URLS.USERS);
  const data: UserResponse = await response.json();
  return data.results;
}
