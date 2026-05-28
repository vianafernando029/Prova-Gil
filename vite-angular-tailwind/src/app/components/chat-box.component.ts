import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../service/user.service';
import { ChatItemComponent } from './chat-item.component';

@Component({
  selector: 'app-chat-box',
  standalone: true,
  imports: [CommonModule, ChatItemComponent],
  template: `
    <section class="w-[360px] h-screen border-r bg-white flex flex-col">

      <!-- Cabeçalho -->
      <div class="flex items-center justify-between px-4 py-3 border-b">
        <h1 class="text-xl font-bold">Conversas</h1>
        <div class="flex gap-3 text-gray-500 text-lg">
          <span class="cursor-pointer">✏️</span>
          <span class="cursor-pointer">⋯</span>
        </div>
      </div>

      <!-- Busca -->
      <div class="px-3 py-2 border-b">
        <input
          type="text"
          placeholder="Procurar uma conversa"
          class="
            w-full bg-gray-100 rounded-xl
            px-4 py-2 text-sm outline-none
          "
        />
      </div>

      <!-- Lista de conversas -->
      <div class="overflow-y-auto flex-1">
        <app-chat-item
          *ngFor="let user of userService.users()"
          [user]="user"
        />
      </div>

    </section>
  `
})

export class ChatBoxComponent {
  userService = inject(UserService);
}