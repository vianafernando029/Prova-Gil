<script lang="ts">
  import { userState } from '../states/user-state.svelte';
  import StoriesItem from './StoriesItem.svelte';
</script>

<div class="bg-white rounded-2xl p-4 shadow-sm">
  <div class="flex items-center justify-between mb-4">
    <h2 class="text-lg font-bold">Stories</h2>
    <button class="text-sm text-gray-400 flex items-center gap-1">▶ Watch all</button>
  </div>

  <div class="flex gap-4 overflow-x-auto pb-2">
    {#each userState.users.slice(0, 8) as user (user.login.uuid)}
      <StoriesItem {user} />
    {/each}
  </div>
</div>
