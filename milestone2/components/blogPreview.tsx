// styles are now in app/globals.css
import Image from "next/image";
import type { Blog } from "@/app/blogData";
import Link from "next/link";

type Props = {
  blog: Blog;
};

export default function BlogPreview({ blog }: Props) {
  return (
    <article className="blog-post">
      <Image
        src={`/${blog.image}`}
        alt={blog.imageAlt}
        width={600}
        height={350}
        className="blog-image"
      />
      <h2>
        <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
      </h2>
      <p className="blog-meta">
        <em>{blog.date}</em>
      </p>
      <p>{blog.description}</p>
      <Link href={`/blog/${blog.slug}`} className="read-more">
        Read More →
      </Link>
    </article>
  );
}
