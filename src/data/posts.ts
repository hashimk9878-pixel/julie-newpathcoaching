/**
 * Blog posts. The blog page shows placeholder cards until this list has posts.
 * Add a post by adding an object below; the first post in the list is shown as the featured post.
 * Images go in public/images/blog/ and are referenced as "blog/your-image.jpg".
 */
export type Topic = "all" | "grief" | "transitions" | "workshops" | "resources";

export const TOPICS: { id: Topic; label: string }[] = [
  { id: "all", label: "All" },
  { id: "grief", label: "Grief" },
  { id: "transitions", label: "Life transitions" },
  { id: "workshops", label: "Workshops" },
  { id: "resources", label: "Resources" },
];

export type Post = {
  slug: string;
  title: string;
  summary: string;
  topic: Exclude<Topic, "all">;
  /** e.g. "January 14, 2027" */
  date: string;
  readMinutes: number;
  /** file name inside public/images, e.g. "blog/first-post.jpg" */
  image: string;
  imageAlt: string;
};

export const posts: Post[] = [];
