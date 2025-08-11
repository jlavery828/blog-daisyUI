<script lang="ts">
  import { marked } from 'marked';
  import { user } from '$lib/stores/user';
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';

  let { data } = $props();
  let post = data.posts;
  const html = marked(post.markdown); // Convert markdown string to HTML

  console.log($user?.username, "Is this correct?");

  const userName = $state($user?.username)
  
  async function handleDelete() {
        const confirmed = confirm('Are you sure you want to delete this post?');
        if (!confirmed) return;

        const token = localStorage.getItem('access_token');
        if (!token) {
            alert('You must be logged in to delete this post.');
            return;
        }

        const domain_1 = "https://codetitan.io"
        const domain_2 = "http://localhost:8000"
        const res = await fetch(`${domain_1}/api/posts/${data.posts.id}/`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`
        }
        });

        if (res.ok) {
            alert('Post deleted');
            goto('/blog');
        } else {
            const errorData = await res.json();
            alert('Failed to delete post: ' + (errorData.detail || res.statusText));
        }
    }
</script>


<!-- New Post Layout -->
<div class="container mx-auto px-4 py-8">
  <!-- Post Header -->
  <div class="mb-10">
    <h1 class="text-4xl font-bold mb-2">{data.posts.title}</h1>
    <p class="text-sm text-gray-500">By <span class="font-semibold">{data.posts.author}</span> · {data.posts.updated_at}</p>
    <!-- {#if $user && data.posts.author && $user.id === data.posts.author.id} -->
      <a href={`/blog/${data.posts.id}/update`} class="btn btn-secondary">Edit Post</a>
    <!-- {/if} -->
    <!-- Show this button only if the user is the post author -->
    <!-- {#if data.user?.username === data.posts.author} -->
        <button class="btn btn-error mt-4" onclick={handleDelete}>
            Delete Post
        </button>
    <!-- {/if} -->
  </div>

  <!-- Featured Image -->
  <div class="mb-8">
    <img
      src="{data.posts.featured_image}"
      class="rounded-lg shadow-lg w-full max-h-[600px] object-cover"
      alt="AI Illustration"
    />
  </div>

  <!-- Markdown Content -->
  <div class="markdown">
    {@html html}
  </div>

  <!-- Post Content -->
  <div class="prose max-w-none">
    {@html data.posts.content}
    <p>
      {#each data.posts.images as image}
        <img src={image.image} alt="description" class="rounded-md mb-4 shadow-md w-full max-h-96 object-cover" />
      {/each}
    </p>
  </div>

  <!-- Tags / Footer -->
  <div class="mt-10 flex flex-wrap gap-2">
    {#each data.posts.tags as tag}
        <div class="badge badge-md badge-accent m-1 rounded-md">{tag.name}</div>
    {/each}
  </div>
</div>

<style>
  :global(.markdown) {
    padding: 0.2em 0.4em;
    border-radius: 4px;
  }

  :global(.markdown h1) {
    font-size: 2.4rem;
    font-weight: 700;
    line-height: 2.5rem;
    margin-top: 1.5rem;
    margin-bottom: 1rem;
  }

  :global(.markdown h2) {
    font-size: 2rem;     /* equivalent to ~36px */
    font-weight: 700;       /* bold */
    line-height: 1.3;
    margin-top: 2rem;
    margin-bottom: 1rem;        /* neutral dark gray (Tailwind: gray-800) */
  }

  :global(.markdown h3) {
    font-size: 1.25rem;
    margin-top: 1.5rem;
    margin-bottom: 0.75rem;
  }

  :global(.markdown p) {
    margin-bottom: 1em;
  }
</style>