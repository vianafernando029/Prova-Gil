import {
  Injectable,
  signal
} from '@angular/core';

import { User }
from '../models/user.model';

@Injectable({
  providedIn: 'root'
})

export class ChatSelectedService {

  selectedUser =
    signal<User | null>(null);

  selectUser(user: User) {

    this.selectedUser.set(user);

  }

}