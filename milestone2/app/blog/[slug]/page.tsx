import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { blogs } from "@/app/blogData";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);
  return {
    title: blog ? `${blog.title} - Victor Wu` : "Blog post",
    description: blog ? blog.description : "Blog post",
  };
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug)!;

  return (
    <>
      <main className="blog-page">
        <Link href="/blog" className="back-link">
          ← Back to Blogs
        </Link>
        <h1 className="page-title">{blog.title}</h1>
        <p className="blog-meta">
          <em>Posted on: {blog.date}</em>
        </p>
        {blog.image && (
          <Image
            src={`/${blog.image}`}
            alt={blog.imageAlt}
            width={800}
            height={450}
            className="blog-image"
          />
        )}

        <div className="blog-content">
          <p>{blog.description}</p>
        </div>
      </main>

      <footer className="footer">
        ©2025 Victor Wu's Personal Website | All Rights Reserved
      </footer>
    </>
  );
}
