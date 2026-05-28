import {
  Injectable,
  signal
} from '@angular/core';

import { User } from '../models/user.model';

import { UserApi } from '../api/user.api';

@Injectable({
  providedIn: 'root'
})

export class UserService {

  users =
    signal<User[]>([]);

  constructor(
    private userApi: UserApi
  ) {

    this.loadUsers();

  }

  loadUsers() {

    this.userApi
      .getUsers()
      .subscribe({

        next: (response) => {

          this.users.set(
            response.results
          );

        }

      });

  }

}