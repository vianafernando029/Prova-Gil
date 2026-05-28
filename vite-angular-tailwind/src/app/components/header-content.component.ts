import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatSelectedService } from '../service/chat-selected.service';

@Component({
  selector: 'app-header-content',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header
      *ngIf="chatSelected.selectedUser()"
      class="
        h-[65px] border-b bg-gray-100
        flex items-center px-4 gap-3
      "
    >
      <img
        [src]="chatSelected.selectedUser()?.picture?.medium"
        class="w-10 h-10 rounded-full"
      />

      <div class="flex-1">
        <h2 class="font-semibold text-sm">
          {{ chatSelected.selectedUser()?.name?.first }}
          {{ chatSelected.selectedUser()?.name?.last }}
        </h2>
        <p class="text-xs text-green-600">online</p>
      </div>

      <!-- Ícones do header -->
      <div class="flex gap-4 text-gray-500">
        <span class="cursor-pointer">📞</span>
        <span class="cursor-pointer">🎥</span>
        <span class="cursor-pointer">🔍</span>
      </div>

    </header>
  `
})

export class HeaderContentComponent {
  chatSelected = inject(ChatSelectedService);
}