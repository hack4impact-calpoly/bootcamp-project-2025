import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import blogs from "../../blogData";
import styles from "../blog.module.css";

interface BlogPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPageProps) {
  const blog = blogs.find((b) => b.slug === params.slug);

  if (!blog) {
    notFound();
  }

  return (
    <main className={styles.main}>
      <Link href="/blog" className={styles.backLink}>
        ← Back to Blog List
      </Link>

      <h1 className={styles.title}>{blog.title}</h1>
      <p className={styles.date}>Date: {blog.date}</p>

      <Image
        src={blog.image}
        alt={blog.imageAlt}
        width="500"
        height="300"
        style={{ width: "100%", height: "auto" }}
        className={styles.blogImage}
      />

      <p className={styles.content}>{blog.content}</p>
    </main>
  );
}
