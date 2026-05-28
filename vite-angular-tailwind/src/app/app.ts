import { Component } from '@angular/core';
import { SideMenuComponent } from './components/side-menu.component';
import { ChatBoxComponent } from './components/chat-box.component';
import { ChatContentComponent } from './components/chat-content.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SideMenuComponent,
    ChatBoxComponent,
    ChatContentComponent
  ],
  template: `
    <main class="flex h-screen w-screen overflow-hidden bg-white">
      <app-side-menu />
      <app-chat-box />
      <app-chat-content class="flex-1 min-w-0" />
    </main>
  `
})

export class App {}