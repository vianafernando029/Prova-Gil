import { fetchUsers } from '../api/user.service';
import type { User } from '../models/user.model';

class UserState {
  users = $state<User[]>([]);

  async load() {
    this.users = await fetchUsers();
  }
}

export const userState = new UserState();
