type Blog = {
  title: string;
  date: string;
  description: string;
  image: string;
  imageAlt: string;
  slug: string;
};

const blogs: Blog[] = [
  {
    title: "My First Blog Post",
    date: "2025-10-08",
    description: "An introduction to my new blog",
    image: "./yellow-flower.jpg",
    imageAlt: "Cover image for first blog post",
    slug: "my-first-blog-post",
  },
  {
    title: "My Dog",
    date: "2025-10-08",
    description: "Appreciation for my dog",
    image: "./luna.jpg",
    imageAlt: "My dog",
    slug: "my-dog",
  },
];

const blogContainer = document.getElementById("blog-container");

if (blogContainer) {
  blogs.forEach((blog) => {
    const blogDiv = document.createElement("div");
    blogDiv.className = "blog-post";

    const blogLink = document.createElement("a");
    blogLink.href = `blogs/${blog.slug}.html`;
    blogLink.className = "blog-link";

    const image = document.createElement("img");
    image.src = blog.image;
    image.alt = blog.imageAlt;
    image.className = "blog-image";

    const title = document.createElement("h1");
    title.textContent = blog.title;

    const desc = document.createElement("p");
    desc.textContent = blog.description;

    blogDiv.appendChild(title);
    blogDiv.appendChild(image);
    blogDiv.appendChild(desc);

    blogLink.appendChild(blogDiv);
    blogContainer.appendChild(blogLink);
  });
}
