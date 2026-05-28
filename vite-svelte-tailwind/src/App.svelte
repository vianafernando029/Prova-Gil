<script lang="ts">
  import { onMount } from 'svelte';
  import { userState } from './lib/states/user-state.svelte';
  import { photoState } from './lib/states/photo-state.svelte';
  import Profile from './lib/components/Profile.svelte';
  import Menu from './lib/components/Menu.svelte';
  import Stories from './lib/components/Stories.svelte';
  import Feed from './lib/components/Feed.svelte';

  onMount(async () => {
    await userState.load();
    await photoState.load();
  });
</script>

<main class="flex h-screen bg-gray-50 overflow-hidden">

  <!-- Sidebar esquerda -->
  <aside class="w-[260px] border-r bg-white flex flex-col p-6 gap-4 overflow-y-auto shrink-0">
    <Profile />
    <Menu />
  </aside>

  <!-- Conteúdo direito -->
  <section class="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
    <Stories />
    <Feed />
  </section>

</main>
