import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
// import type { PostsResponse } from '$lib/types';


export const load = (async ({params, fetch}) => {
    console.log("Blog id: ", params.id);
    const domain_1 = "https://codetitan.io"
    const postsRes = await fetch(`${domain_1}/api/posts/${params.id}`)

    if(!postsRes.ok) {
        error(postsRes.status, 'An error has occured!')
    } else {
        console.log("Post Res in +page.server.ts", postsRes)
    }
    return {
        domain: domain_1,
        title: 'The Blog',
        description: 'Our blog posts',
        posts: (await postsRes.json())
    };
}) satisfies PageServerLoad;