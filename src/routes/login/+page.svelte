<script lang="ts">
  import { goto } from '$app/navigation';
  import { user } from '$lib/stores/user';

  let username = '';
  let password = '';
  let error = '';

  const domain_1 = "https://codetitan.io"
  const domain_2 = "http://localhost:8000"

  async function handleLogin() {
    const res = await fetch(`${domain_1}/api/token/`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);
      user.set(data); // ✅ this updates the navbar even before navigating
      await goto('/');
    } else {
      error = data.detail || 'Login failed';
    }
  }
</script>

<div class="flex items-center justify-center min-h-screen bg-base-200">
  <div class="card card-border bg-base-100 w-120 p-6">
    <h1 class="text-2xl font-bold mb-6 text-center">Login</h1>
    <form on:submit|preventDefault={handleLogin} class="space-y-4">
      <div>
        <label class="block mb-1 font-medium">Username</label>
        <input type="text" bind:value={username} class="input input-primary w-full" />
      </div>
      <div>
        <label class="block mb-1 font-medium">Password</label>
        <input type="password" bind:value={password} class="input input-accent input-bordered w-full" />
      </div>
      <button type="submit" class="btn btn-primary w-full">Log In</button>
    </form>
  </div>
</div>

<div class="container">
    <form on:submit|preventDefault={handleLogin}>
        <input type="text" class="input input-primary" bind:value={username} placeholder="Username" />
        <input type="password" class="input input-secondary" bind:value={password} placeholder="Password" />
        <button type="submit" class="btn btn-accent">Log In</button>
        {#if error}<p class="text-red-500">{error}</p>{/if}
    </form>

    {#if error}
      <p class="text-red-500">{error}</p>
    {/if}
</div>

