"use client";
export default function ResumePage() {
  return (
    <>
      <main>
        <h1 className="page-title">Resume</h1>

        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <button className="button" onClick={() => window.print()}>
            Download PDF
          </button>
        </div>

        <div className="resume">
          <section className="section">
            <h2>Education</h2>
            <div className="entry">
              <h3>California Polytechnic State University, San Luis Obispo</h3>
              <p>
                <em>Degree in Software Engineering, Graduation Year: 2028</em>
              </p>
              <p>Relevant coursework, honors, or achievements</p>
            </div>
          </section>

          <section className="section">
            <h2>Experience</h2>
            <div className="entry">
              <h3>Job Title - Company Name</h3>
              <p>
                <em>Start Date - End Date</em>
              </p>
              <ul>
                <li>Lorem Ipsem</li>
                <li>Lorem Ipsem</li>
                <li>Lorem Ipsem</li>
              </ul>
            </div>

            <div className="entry">
              <h3>Job Title - Company Name</h3>
              <p>
                <em>Start Date - End Date</em>
              </p>
              <ul>
                <li>Lorem Ipsem</li>
                <li>Lorem Ipsem</li>
                <li>Lorem Ipsem</li>
              </ul>
            </div>
          </section>

          <section className="section">
            <h2>Skills</h2>
            <div className="entry">
              <p>
                <strong>Programming Languages:</strong> Python, JavaScript,
                Java, C/C++, C#, RISC-V Assembly.
              </p>
              <p>
                <strong>Technologies:</strong> React, Node.js, Git
              </p>
              <p>
                <strong>Tools:</strong> VS Code, GitHub, Pycharm, IntelliJ IDEA
              </p>
            </div>
          </section>

          <section className="section">
            <h2>Projects</h2>
            <div className="entry">
              <h3>Project Name</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
                dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
                rutrum mi ultrices sit amet. Quisque lobortis consequat
                vulputate.
              </p>
            </div>
            <div className="entry">
              <h3>Another Project</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
                dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
                rutrum mi ultrices sit amet. Quisque lobortis consequat
                vulputate.
              </p>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        ©2025 Victor Wu's Personal Website | All Rights Reserved
      </footer>
    </>
  );
}
