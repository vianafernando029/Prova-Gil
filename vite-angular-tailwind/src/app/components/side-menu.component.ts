import { Component } from '@angular/core';

@Component({
  selector: 'app-side-menu',

  standalone: true,

  template: `

    <aside
      class="
        w-[80px]
        bg-gray-100
        border-r
        flex
        flex-col
        items-center
        py-6
        gap-6
      "
    >

      <img
        src="https://i.pravatar.cc/100"
        class="
          w-14
          h-14
          rounded-full
        "
      />

      <div class="text-3xl">
        💬
      </div>

      <div class="text-3xl">
        ⚙️
      </div>

    </aside>

  `
})

export class SideMenuComponent {}