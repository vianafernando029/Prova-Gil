<script lang="ts">
  import type { PostItem } from '../states/photo-state.svelte';
  import type { User } from '../models/user.model';
  import { photoState } from '../states/photo-state.svelte';

  let { post, user }: { post: PostItem; user: User } = $props();

  const imageUrl = `https://picsum.photos/seed/${post.photo.id}/600/400`;
</script>

<div class="bg-white rounded-2xl overflow-hidden shadow-sm">
  <img
    src={imageUrl}
    alt={post.photo.author}
    class="w-full h-52 object-cover"
  />

  <div class="p-3">
    <!-- Usuário -->
    <div class="flex items-center gap-2 mb-2">
      <img
        src={user.picture.thumbnail}
        alt={user.name.first}
        class="w-8 h-8 rounded-full"
      />
      <span class="text-sm font-semibold">{user.name.first}</span>
    </div>

    <!-- Curtir e comentários -->
    <div class="flex gap-4 text-sm">
      <button
        onclick={() => photoState.toggleLike(post.photo.id)}
        class="flex items-center gap-1 transition-transform active:scale-110"
      >
        <span class={post.liked ? 'text-red-500 text-lg' : 'text-gray-400 text-lg'}>
          {post.liked ? '♥' : '♡'}
        </span>
        <span class={post.liked ? 'text-red-500 font-semibold' : 'text-gray-500'}>
          {post.likes}
        </span>
      </button>

      <span class="flex items-center gap-1 text-gray-400">
        💬 {post.comments}
      </span>
    </div>
  </div>
</div>
