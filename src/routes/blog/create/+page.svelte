<script lang="ts">
  import { onMount } from 'svelte';
  //import CKEditor from '$lib/components/CKEditor.svelte';
  import { marked } from 'marked'; // or markdown-it

  let markdown = '';

  let title = '';
  let content = '';
  let tags = []; // default to empty array to avoid loop error
  let featuredImageFile: FileList;
  let featuredImagePreview: string | null = null;
  let files: FileList;
  let token = '';

  onMount(async () => {
    token = localStorage.getItem('access_token') || '';
  });

  async function handleSubmit() {
    const formData = new FormData();
    formData.append('title', title);
    formData.append('markdown', markdown);
    formData.append('content', content);
    tags.forEach(tag => formData.append('tags', tag));

    // Append featured image
    if (featuredImageFile && featuredImageFile[0]) {
      formData.append('featured_image', featuredImageFile[0]);
    }

    for (const file of files ?? []) {
      formData.append('images', file);
    }

    console.log(formData)

    const domain_1 = "https://codetitan.io"
    const domain_2 = "http://localhost:8000"
    const res = await fetch(`${domain_1}/api/post/create/`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
        // ❌ Do NOT set 'Content-Type': browser handles it for FormData
      },
      body: formData
    });

    if (res.ok) {
      alert('Post created!');
    } else {
      const errorData = await res.json();
      alert(`Failed to create post: ${errorData?.detail || 'Unknown error'}`);
    }
  }
</script>

<div class="container mx-auto px-4 py-10">
  <h1 class="text-3xl font-bold mb-6">Create Blog Post</h1>
    <form on:submit|preventDefault={handleSubmit} class="space-y-6">
    <input type="text" bind:value={title} placeholder="Title" class="input input-bordered w-full" />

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

    <!-- Featured Image Upload -->
    <div>
      <label class="block mb-2 font-medium">Featured Image</label>
      <input
        type="file"
        accept="image/*"
        on:change={(e) => {
          featuredImageFile = e.target.files;
          if (featuredImageFile && featuredImageFile[0]) {
            featuredImagePreview = URL.createObjectURL(featuredImageFile[0]);
          } else {
            featuredImagePreview = null;
          }
        }}
        class="file-input file-input-bordered w-full"
      />

      {#if featuredImagePreview}
        <div class="mt-4">
          <label class="block mb-2 font-medium">Image Preview:</label>
          <img src={featuredImagePreview} alt="Featured Preview" class="max-w-xs rounded shadow" />
        </div>
      {/if}
    </div>

    <input type="file" multiple bind:files={files} class="file-input file-input-bordered w-full" />

    <button type="submit" class="btn btn-primary">Submit</button>
    </form>
</div>
