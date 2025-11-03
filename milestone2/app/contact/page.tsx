export default function ContactPage() {
  return (
    <>
      <main>
        <h1 className="page-title">Contact Me</h1>

        <form action="#" method="POST">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Your Name"
            required
          />

          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="your.email@example.com"
            required
          />

          <label htmlFor="subject">Subject:</label>
          <input
            type="text"
            id="subject"
            name="subject"
            placeholder="Subject"
            required
          />

          <label htmlFor="message">Message:</label>
          <textarea
            id="message"
            name="message"
            rows={6}
            placeholder="Your message here..."
            required
          />

          <button type="submit" className="button">
            Send Message
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: 40 }}>
          <h2>Connect With Me</h2>
          <p>
            <a
              href="mailto:victorwu1208@gmail.com"
              style={{ margin: "0 10px" }}
            >
              Email
            </a>{" "}
            |
            <a
              href="https://github.com/VictorWu-oss"
              target="_blank"
              style={{ margin: "0 10px" }}
            >
              GitHub
            </a>{" "}
            |
            <a
              href="https://www.linkedin.com/in/victor-wu-4b7b822a1/"
              target="_blank"
              style={{ margin: "0 10px" }}
            >
              LinkedIn
            </a>{" "}
            |
            <a
              href="https://www.instagram.com/victoriswoozy/"
              target="_blank"
              style={{ margin: "0 10px" }}
            >
              Instagram
            </a>
          </p>
        </div>
      </main>

      <footer className="footer">
        ©2025 Victor Wu's Personal Website | All Rights Reserved
      </footer>
    </>
  );
}
