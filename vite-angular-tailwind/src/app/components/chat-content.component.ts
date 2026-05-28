import { Component, inject, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderContentComponent } from './header-content.component';
import { ChatSelectedService } from '../service/chat-selected.service';
import { randomTime } from '../utils/random';

@Component({
  selector: 'app-chat-content',
  standalone: true,
  imports: [CommonModule, HeaderContentComponent],
  template: `
    <section class="flex-1 h-screen flex flex-col bg-[#efeae2]">

      <app-header-content />

      <!-- Área de mensagens -->
      <div class="flex-1 overflow-y-auto p-6 flex flex-col gap-2">

        <!-- Estado: nenhuma conversa selecionada -->
        <div
          *ngIf="!chatSelected.selectedUser()"
          class="
            h-full flex items-center justify-center
            text-gray-400 text-xl font-semibold
          "
        >
          Selecione uma conversa
        </div>

        <!-- Mensagens quando conversa selecionada -->
        <ng-container *ngIf="chatSelected.selectedUser()">

          <!-- Balão 1: Cidade + Estado + País -->
          <div class="flex justify-end">
            <div class="
              bg-[#d9fdd3] rounded-xl px-4 py-2
              max-w-xs shadow text-sm
            ">
              <p>
                {{ chatSelected.selectedUser()?.location?.city }} -
                {{ chatSelected.selectedUser()?.location?.state }} -
                {{ chatSelected.selectedUser()?.location?.country }}
              </p>
              <div class="flex justify-end items-center gap-1 mt-1">
                <span class="text-[10px] text-gray-400">{{ time1 }}</span>
                <span class="text-blue-400 text-xs">✓✓</span>
              </div>
            </div>
          </div>

          <!-- Balão 2: Endereço -->
          <div class="flex justify-end">
            <div class="
              bg-[#d9fdd3] rounded-xl px-4 py-2
              max-w-xs shadow text-sm
            ">
              <p>
                {{ chatSelected.selectedUser()?.location?.street?.name }},
                {{ chatSelected.selectedUser()?.location?.street?.number }}
              </p>
              <div class="flex justify-end items-center gap-1 mt-1">
                <span class="text-[10px] text-gray-400">{{ time2 }}</span>
                <span class="text-blue-400 text-xs">✓✓</span>
              </div>
            </div>
          </div>

        </ng-container>

      </div>

    </section>
  `
})

export class ChatContentComponent {

  chatSelected = inject(ChatSelectedService);

  time1 = randomTime();
  time2 = randomTime();

}