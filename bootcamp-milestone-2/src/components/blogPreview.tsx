import Image from "next/image";
import Link from "next/link";
import { Blog } from "../app/blogData";
import styles from "./blogPreview.module.css";

export default function BlogPreview(props: Blog) {
  return (
    <Link href={`/blog/${props.slug}`} className={styles.blogLink}>
      <div className={styles.blogPost}>
        <Image
          src={props.image}
          alt={props.imageAlt}
          width="500"
          height="300"
          style={{ width: "100%", height: "auto" }}
          className={styles.blogImage}
        />
        <h3 className={styles.blogTitle}>{props.title}</h3>
        <p className={styles.blogDescription}>{props.description}</p>
        <p className={styles.blogDate}>{props.date}</p>
      </div>
    </Link>
  );
}
