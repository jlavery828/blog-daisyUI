<script lang="ts">
    import { onMount } from 'svelte';

	let isAuthenticated = $state(false);

	onMount(() => {
		const token = localStorage.getItem('access_token');
		if (token) {
			isAuthenticated = true;
		}
	});

    let { data } = $props();

</script>

<div class="container mx-auto px-4 py-8">
	<section class="mb-16 text-center">
		<h1 class="mb-3 text-4xl font-bold md:text-5xl">{data.title}</h1>

        {#if isAuthenticated}
			<a href="/blog/create" class="btn btn-primary">Create Post</a>
        
		{/if}
	</section>
	<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
		{#each data.posts as post}
            <div class="card card-border border border-accent hover:shadow-accent hover:shadow-lg w-96 shadow-sm">
                <figure>
                    {#if post.featured_image}
                        <img src="{post.featured_image}" alt="" />
                    {/if}
                </figure>
                <div class="card-body bg-primary-content rounded-md">
                    <a href="/blog/{post.id}" class="no-underline">
                        <h2 class="card-title text-primary">
                        {post.title}
                        <div class="badge badge-secondary">NEW</div>
                    </h2>
                    </a>
                    <div class="prose max-w-none"><p class="text-secondary">{@html post.markdown.slice(0, 200)}...</p></div>
                    <div class="card-actions justify-end">
                        {#each post.tags as tag}
                            <div class="badge badge-md badge-accent m-1 rounded-md">{tag.name}</div>
                        {/each}
                    </div>
                </div>
            </div>
		{/each}
	</div>
</div>