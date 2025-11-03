export default function ProjectsPage() {
  return (
    <>
      <main>
        <h1 className="page-title">My Projects</h1>

        <div className="project">
          <a className="item-link" href="#" target="_blank">
            <img className="project-image" src="/ph1.jpg" alt="Project 1" />
          </a>
          <div className="project-details">
            <p className="project-name">Project Name 1</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
              dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
              rutrum mi ultrices sit amet. Quisque lobortis consequat vulputate.
            </p>
            <p>
              <a href="#" target="_blank">
                View Project →
              </a>
            </p>
          </div>
        </div>

        <div className="project">
          <a className="item-link" href="#" target="_blank">
            <img className="project-image" src="/ph2.jpg" alt="Project 2" />
          </a>
          <div className="project-details">
            <p className="project-name">Project Name 2</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
              dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
              rutrum mi ultrices sit amet. Quisque lobortis consequat vulputate.
            </p>
            <p>
              <a href="#" target="_blank">
                View Project →
              </a>
            </p>
          </div>
        </div>

        <div className="project">
          <a className="item-link" href="#" target="_blank">
            <img className="project-image" src="/ph3.jpg" alt="Project 3" />
          </a>
          <div className="project-details">
            <p className="project-name">Project Name 3</p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce
              dictum maximus nulla id feugiat. Donec laoreet posuere nibh, vel
              rutrum mi ultrices sit amet. Quisque lobortis consequat vulputate.
            </p>
            <p>
              <a href="#" target="_blank">
                View Project →
              </a>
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
