<script lang="ts">
  import { userState } from '../states/user-state.svelte';

  const me = $derived(userState.users[0]);
</script>

{#if me}
  <div class="flex flex-col items-center gap-3">
    <div class="self-start">
      <span class="text-2xl font-bold italic text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500">
        𝕀 Instagram
      </span>
    </div>

    <div class="w-20 h-20 rounded-full p-[2px] bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 mt-4">
      <img
        src={me.picture.large}
        alt={me.name.first}
        class="w-full h-full rounded-full border-2 border-white object-cover"
      />
    </div>

    <div class="text-center">
      <p class="font-bold">{me.name.first} {me.name.last}</p>
      <p class="text-sm text-gray-400">@{me.location.city}</p>
    </div>

    <div class="flex gap-4 text-center text-sm w-full justify-around border-y py-3">
      <div>
        <p class="font-bold">75</p>
        <p class="text-gray-400 text-xs">POSTS</p>
      </div>
      <div>
        <p class="font-bold">2.5k</p>
        <p class="text-gray-400 text-xs">FOLLOWERS</p>
      </div>
      <div>
        <p class="font-bold">5.2k</p>
        <p class="text-gray-400 text-xs">FOLLOWING</p>
      </div>
    </div>
  </div>
{/if}
