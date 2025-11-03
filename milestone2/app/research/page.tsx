export default function ResearchPage() {
  return (
    <>
      <main>
        <h1 className="page-title">Research</h1>

        <div className="resume">
          <section className="section">
            <h2>Research Interests</h2>
            <p>Brief overview of my research interests and areas of focus.</p>
          </section>

          <section className="section">
            <h2>Publications</h2>
            <div className="entry">
              <h3>Publication Title 1</h3>
              <p>
                <em>Authors, Journal/Conference Name, Year</em>
              </p>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
                dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
                rutrum mi ultrices sit amet. Quisque lobortis consequat
                vulputate.
              </p>
              <p>
                <a href="#" target="_blank">
                  View Paper →
                </a>
              </p>
            </div>
          </section>

          <section className="section">
            <h2>Current Research</h2>
            <div className="entry">
              <h3>Research Project Title</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
                dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
                rutrum mi ultrices sit amet. Quisque lobortis consequat
                vulputate.
              </p>
            </div>
          </section>

          <section className="section">
            <h2>Collaborations</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
              dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
              rutrum mi ultrices sit amet. Quisque lobortis consequat vulputate.
            </p>
          </section>
        </div>
      </main>

      <footer className="footer">
        ©2025 Victor Wu's Personal Website | All Rights Reserved
      </footer>
    </>
  );
}
