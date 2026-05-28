import {
  Component,
  Input,
  inject
} from '@angular/core';

import { User } from '../models/user.model';
import { ChatSelectedService } from '../service/chat-selected.service';
import { randomTime } from '../utils/random';

@Component({
  selector: 'app-chat-item',
  standalone: true,
  template: `
    <div
      (click)="selectChat()"
      class="
        flex items-center gap-4
        px-4 py-4
        hover:bg-gray-100
        cursor-pointer border-b
      "
    >
      <img
        [src]="user.picture.medium"
        class="w-14 h-14 rounded-full"
      />

      <div class="flex-1 min-w-0">
        <div class="flex justify-between items-center">
          <h2 class="font-semibold text-sm">
            {{ user.name.first }} {{ user.name.last }}
          </h2>
          <span class="text-xs text-gray-400 ml-2 shrink-0">
            {{ time }}
          </span>
        </div>
        <p class="text-sm text-gray-500 truncate">
          {{ user.email }}
        </p>
      </div>
    </div>
  `
})

export class ChatItemComponent {

  @Input({ required: true })
  user!: User;

  time = randomTime();

  private chatSelected = inject(ChatSelectedService);

  selectChat() {
    this.chatSelected.selectUser(this.user);
  }
}