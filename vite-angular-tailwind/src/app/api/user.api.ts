import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  API_URLS
} from './api.urls';

import {
  UserResponse
} from '../models/user.model';

@Injectable({
  providedIn: 'root'
})

export class UserApi {

  private http =
    inject(HttpClient);

  getUsers() {

    return this.http.get<UserResponse>(
      API_URLS.USERS
    );

  }

}