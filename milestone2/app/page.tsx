export default function Home() {
  return (
    <>
      <main>
        <h1 className="page-title">Welcome to My Personal Website</h1>

        <div className="about">
          <div className="about-image">
            <img src="/me in kayak.jpg" alt="Victor Wu" />
          </div>
          <div className="about-text">
            <h2>About Me</h2>
            <p>
              Hello! I'm Victor Wu, a 2nd Year Software Engineering Student at
              California Polytehnic State University, San Luis Obispo. I love
              learning more about applications of software development, AI's
              progress, and emerging technologies. This is my personal website
              that showcases my work, research, resume, blog and contact
              information.
            </p>
            <p>
              I am a heavy outdoor enthusiast who enjoys hiking, kayaking, and
              exploring nature in my free time. I also love yapping (talking)
              with friends, philosophy, moral dilemmas, and what's going on in
              the world. I am heavy on eating whether it be going out and trying
              new foods or conjuring up meals on my own.
            </p>
          </div>
        </div>
      </main>

      <footer className="footer">
        ©2025 Victor Wu's Personal Website | All Rights Reserved
      </footer>
    </>
  );
}
