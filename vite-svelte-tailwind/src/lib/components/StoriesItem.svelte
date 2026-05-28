<script lang="ts">
  import type { User } from '../models/user.model';
  import StoryModal from './StoryModal.svelte';

  let { user }: { user: User } = $props();

  let open = $state(false);
</script>

<div class="flex flex-col items-center gap-1 cursor-pointer shrink-0" onclick={() => open = true} role="button" tabindex="0" onkeydown={(e) => e.key === 'Enter' && (open = true)}>
  <div class="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500">
    <img
      src={user.picture.medium}
      alt={user.name.first}
      class="w-full h-full rounded-full border-2 border-white object-cover"
    />
  </div>
  <span class="text-xs text-gray-700 truncate max-w-[64px] text-center">
    {user.name.first}
  </span>
</div>

{#if open}
  <StoryModal {user} onclose={() => open = false} />
{/if}
