import BlogPreview from "@/components/blogPreview";
import { blogs } from "@/app/blogData";

export default function BlogPage() {
  return (
    <>
      <main>
        <h1 className="page-title">Blog</h1>
        <div id="blogs">
          {blogs.map((blog) => (
            <BlogPreview key={blog.slug} blog={blog} />
          ))}
        </div>
      </main>

      <footer className="footer">
        ©2025 Victor Wu's Personal Website | All Rights Reserved
      </footer>
    </>
  );
}
