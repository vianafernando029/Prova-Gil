<script lang="ts">
  import type { User } from '../models/user.model';

  let { user, onclose }: { user: User; onclose: () => void } = $props();
</script>

<!-- Overlay -->
<div
  class="fixed inset-0 bg-black/70 z-50 flex items-center justify-center"
  onclick={onclose}
  role="button"
  tabindex="0"
  onkeydown={(e) => e.key === 'Escape' && onclose()}
>
  <!-- Card do story -->
  <div
    class="relative w-[340px] h-[580px] rounded-2xl overflow-hidden shadow-2xl"
    onclick={(e) => e.stopPropagation()}
    role="presentation"
  >
    <!-- Foto de perfil como story (ocupa tudo) -->
    <img
      src={user.picture.large}
      alt={user.name.first}
      class="w-full h-full object-cover"
    />

    <!-- Gradiente topo -->
    <div class="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 to-transparent" />

    <!-- Info do usuário no topo -->
    <div class="absolute top-4 left-4 flex items-center gap-2">
      <img
        src={user.picture.thumbnail}
        alt={user.name.first}
        class="w-9 h-9 rounded-full border-2 border-white"
      />
      <div>
        <p class="text-white text-sm font-semibold">{user.name.first} {user.name.last}</p>
        <p class="text-white/70 text-xs">{user.location.city}</p>
      </div>
    </div>

    <!-- Botão fechar -->
    <button
      onclick={onclose}
      class="absolute top-4 right-4 text-white text-2xl leading-none"
    >
      ✕
    </button>

    <!-- Barra de progresso fake no topo -->
    <div class="absolute top-2 inset-x-3 h-[3px] bg-white/30 rounded-full">
      <div class="h-full w-3/4 bg-white rounded-full" />
    </div>
  </div>
</div>
