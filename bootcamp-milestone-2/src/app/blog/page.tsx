import blogs from "../blogData";
import BlogPreview from "../../components/blogPreview";
import styles from "./blog.module.css";

export default function BlogPage() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Blog</h1>
      <div className={styles.blogContainer}>
        {blogs.map((blog) => (
          <BlogPreview key={blog.slug} {...blog} />
        ))}
      </div>
    </main>
  );
}
