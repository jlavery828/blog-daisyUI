<script lang="ts">
	import '../app.css';
  import { onMount } from 'svelte';
  //import { writable } from 'svelte/store';
  import { goto } from '$app/navigation';
  import { user } from '$lib/stores/user';

  let theme = 'cupcake'; // or load from user preference/localStorage

  function switchTheme(newTheme) {
    theme = newTheme;
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme); // optional: persist
  }

  async function handleLogout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    user.set(null); // ✅ clear user on logout
    goto('/login');
  }


  onMount(async () => {

    const saved = localStorage.getItem('theme');
    if (saved) {
      switchTheme(saved);
    }

    const domain_1 = "https://codetitan.io"
    const domain_2 = "http://localhost:8000"
    const token = localStorage.getItem('access_token');
    
    const res = await fetch(`${domain_1}/api/me/`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (res.ok) {
      const data = await res.json();
      user.set(data);
    } else {
      user.set(null);
    }
  });


</script>

<div class="navbar bg-primary text-primary-content">
  <div class="flex-1">
    <a href="/" class="btn btn-ghost text-xl">CodeTitan</a>
  </div>
  <div class="flex-none">
    <ul class="menu menu-horizontal px-1">
      <li><a href="/">Home</a></li>
      <li><a href="/blog">Blog</a></li>
      
      <li>
        {#if $user}
          <button on:click={handleLogout} class="btn btn-secondary">Log Out</button>
        {:else}
          <a href="/login" class="btn btn-success">Log In</a>
        {/if}
      </li>
      <li>
        <select on:change={(e) => switchTheme((e.target as HTMLTextAreaElement).value)} class="select select-bordered bg-accent">
          <option value="light">Theme: Light</option>
          <option value="dark">Theme: Dark</option>
          <option value="abyss">Theme: Abyss</option>
          <option value="night">Theme: Night</option>
          <option value="cupcake">Theme: Cupcake</option>
          <option value="dracula">Theme: Dracula</option>
        </select>
      </li>
    </ul>
  </div>
</div>

<!-- <div class="container mx-auto px-4"> -->
	<slot />
<!-- </div> -->

<style>
  select option {
    background-color: #1f2937; /* Dark gray (Tailwind's gray-800) */
    color: white; /* Make text readable */
  }

  /* Optional: highlight hover/selected state */
  select option:checked,
  select option:hover {
    background-color: hsl(var(--b3)); /* base-300 */
    color: hsl(var(--bc));
  }
</style>