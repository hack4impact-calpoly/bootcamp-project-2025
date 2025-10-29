import styles from "./contact.module.css";

export default function ContactPage() {
  return (
    <div className={styles.container}>
      <h1>Contact</h1>
      <form className={styles.form}>
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name" required />

        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required />

        <label htmlFor="message">Message:</label>
        <textarea id="message" name="message" rows={5} required></textarea>

        <input type="submit" value="Submit" />
      </form>
    </div>
  );
}
