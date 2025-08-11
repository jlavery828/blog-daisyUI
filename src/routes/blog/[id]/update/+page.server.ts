import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, fetch }) => {
  const domain_1 = "https://codetitan.io"
  const res = await fetch(`${domain_1}/api/posts/${params.id}/`);
  if (!res.ok) {
    return { post: null };
  }
  const post = await res.json();
  return { post };
};