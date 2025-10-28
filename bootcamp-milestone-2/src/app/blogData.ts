export interface Blog {
  title: string;
  date: string;
  description: string;
  image: string;
  imageAlt: string;
  slug: string;
}

const blogs: Blog[] = [
  {
    title: "My First Blog Post",
    date: "2025-10-08",
    description: "An introduction to my new blog",
    image: "/images/yellow-flower.jpg",
    imageAlt: "Cover image for first blog post",
    slug: "my-first-blog-post",
  },
  {
    title: "My Dog",
    date: "2025-10-08",
    description: "Appreciation for my dog",
    image: "/images/luna.jpg",
    imageAlt: "My dog",
    slug: "my-dog",
  },
];

export default blogs;
