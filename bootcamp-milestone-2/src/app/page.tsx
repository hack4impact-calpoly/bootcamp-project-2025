import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main className="main">
        <h1 className="title">Ashley Aring</h1>

        <div className="about">
          <div className="about-image">
            <Image
              src="/profile.jpg"
              alt="Profile Picture"
              width="375"
              height="300"
              style={{ width: "100%", height: "auto" }}
            />
          </div>

          <div className="about-text">
            <p>
              My name is Ashley! I'm a 3rd year Software Engineering student at
              Cal Poly.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
