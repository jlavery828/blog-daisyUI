import type { PageServerLoad } from './$types';
// import type { PostsResponse } from '$lib/types';


export const load = (async () => {
    console.log('Home route server load');
    
    return {
        title: 'Welcome to SynthMind',
        description: 'Home page',
    };
}) satisfies PageServerLoad;