import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
// import type { PostsResponse } from '$lib/types';
import {env} from '$env/dynamic/private'


export const load = (async ({fetch}) => {
    console.log('Blog route server load');
    // console.log('FROM_DOT_ENV ', env.FROM_DOT_ENV)
    const domain_1 = "https://codetitan.io"
    const domain_2 = "http://localhost:8000"
    const postsRes = await fetch(`${domain_1}/api/posts/`)

    if(!postsRes.ok) {
        error(postsRes.status, 'An error has occured!')
    }
    return {
        title: 'The Blog',
        description: 'Our blog posts',
        posts: (await postsRes.json())
    };
}) satisfies PageServerLoad;