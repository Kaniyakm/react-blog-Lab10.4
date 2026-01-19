// In-memory posts store
// This is a single source of truth for posts in this toy app.
// In a production app you'd fetch these from an API or database.
// Keep this file small and export functions to query posts so you can later replace implementation.

export type Post = {
  id: number;
  slug: string; // URL-friendly identifier
  title: string;
  content: string;
};

export const posts: Post[] = [
  {
    id: 1,
    slug: "my-first-post",
    title: "My First Post",
    content:
      "This is the content for my first post. Use this to test dynamic routing using slugs.",
  },
  {
    id: 2,
    slug: "learning-react-router",
    title: "Learning React Router",
    content:
      "React Router makes it straightforward to create nested and dynamic routes in SPAs.",
  },
  {
    id: 3,
    slug: "in-memory-posts",
    title: "Using In-memory Posts",
    content:
      "An in-memory store is useful for demos and prototypes. Later you can replace it with API calls.",
  },
];

// Small helper functions to keep access consistent.
export function getAllPosts() {
  return posts;
}

export function getPostBySlug(slug: string | undefined) {
  if (!slug) return undefined;
  return posts.find((p) => p.slug === slug);
}