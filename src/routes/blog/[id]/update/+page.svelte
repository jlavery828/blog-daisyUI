<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { get } from 'svelte/store';
  import { marked } from 'marked'; // or markdown-it

  let { data } = $props();
  let post = data.post;
  let markdown = $state(post?.markdown || '');
  let postId = '';
  let title = $state(post?.title || '');
  let featured_image = $state(post?.featured_image || '');
  let tags = $state(post?.tags?.map(tag => tag.name) || []);
  let files: FileList;
  let token: string | null = null;

  onMount(async () => {
    token = localStorage.getItem('access_token');
  });

  async function handleUpdate() {
    const formData = new FormData();
    formData.append('title', title);
    if (Array.isArray(tags)) {
      tags.forEach(tag => formData.append('tags', tag.trim()));
    }
    else if (typeof tags === 'string') {
      tags.split(',').forEach(tag => formData.append('tags', tag.trim()));
    }

    if (files) {
      for (const file of files) {
        formData.append('featured_image', file); // match Django field name
      }
    }

    const domain_1 = "https://codetitan.io"
    const res = await fetch(`${domain_1}/api/post/${post.id}/update/`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });

    if (res.ok) {
      alert('Post updated!');
      goto(`/blog/${postId}`);
    } else {
      alert('Update failed.');
    }
  }
</script>

<div class="container mx-auto px-4 py-8">
  <h1 class="text-3xl font-bold mb-4">Edit Blog Post</h1>

  <form on:submit|preventDefault={handleUpdate} class="space-y-6 bg-base-200 p-6 rounded shadow-md">
    <div>
      <label class="block mb-2 font-medium">Title</label>
      <input type="text" bind:value={title} class="input input-bordered w-full" />
    </div>

    <!-- Display Current Featured Image -->
    {#if featured_image}
      <div class="mt-4">
        <label class="block mb-2 font-medium">Current Featured Image</label>
        <img src={featured_image} alt="Featured" class="w-full max-w-sm rounded-md shadow" />
      </div>
    {/if}

    <!-- Upload New Featured Image -->
    <div class="mt-4">
      <label class="block mb-2 font-medium">Replace Featured Image</label>
      <input type="file" bind:files={files} accept="image/*" />
    </div>

    <div>
      <label class="block mb-2 font-medium">Tags (comma separated)</label>
      <input type="text" bind:value={tags} class="input input-bordered w-full" />
    </div>

    <div class="flex flex-col gap-4">
      <!-- Markdown Input -->
      <label for="markdown" class="font-semibold">Markdown Content</label>
      <textarea
        id="markdown"
        bind:value={markdown}
        rows="10"
        class="w-full p-2 border rounded-md"
        placeholder="Write your blog post in Markdown..."
      ></textarea>

      <!-- Markdown Preview -->
      <div class="prose max-w-none border-t pt-4 mt-4">
        <h2>Preview:</h2>
        <div class="mt-2">{@html marked(markdown)}</div>
      </div>
    </div>

    <div>
      <label class="block mb-2 font-medium">Add New Images</label>
      <input type="file" bind:files={files} multiple />
    </div>

    <button type="submit" class="btn btn-primary">Update Post</button>
  </form>
</div>