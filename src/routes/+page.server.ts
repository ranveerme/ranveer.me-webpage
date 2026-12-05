import type { Post } from "$lib/types/posts"
import type { PageServerLoad } from "./$types"

export const prerender = true

// Already featured above, or not worth a card on the homepage
const hidden = ["boe-decisions-and-bank-stocks-study", "welcome-to-ranveer-me"]

export const load: PageServerLoad = async ({ fetch }) => {
  const posts: Post[] = await fetch("/api/posts").then((res) => res.json())

  return {
    total: posts.length,
    posts: posts.filter((post) => !hidden.includes(post.slug ?? "")).slice(0, 4),
  }
}
