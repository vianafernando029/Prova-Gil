<script lang="ts">
  import { photoState } from '../states/photo-state.svelte';
  import { userState } from '../states/user-state.svelte';
  import FeedItem from './FeedItem.svelte';

  let tab = $state<'latest' | 'popular'>('latest');
</script>

<div class="bg-white rounded-2xl p-4 shadow-sm">
  <div class="flex items-center justify-between mb-4">
    <h2 class="text-lg font-bold">Feed</h2>
    <div class="flex gap-3 text-sm">
      <button
        onclick={() => tab = 'latest'}
        class={tab === 'latest' ? 'font-bold border-b-2 border-black' : 'text-gray-400'}
      >
        Latest
      </button>
      <button
        onclick={() => tab = 'popular'}
        class={tab === 'popular' ? 'font-bold border-b-2 border-black' : 'text-gray-400'}
      >
        Popular
      </button>
    </div>
  </div>

  <div class="grid grid-cols-2 gap-4">
    {#each photoState.posts.slice(0, 10) as post (post.photo.id)}
      {#if userState.users[post.userIndex]}
        <FeedItem {post} user={userState.users[post.userIndex]} />
      {/if}
    {/each}
  </div>
</div>
