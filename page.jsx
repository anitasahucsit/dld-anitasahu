
import DepressionQuiz from "@/components/DepressionQuiz";

export default function Home() {
  return (
    <>
      {/* NAVIGATION */}
      <nav>
        <div>
          <b>Depression AI</b>
        </div>

        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#test">Test</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HOME */}
      <section id="home" className="section">
        <h1>
          Design and Development of an Efficient Depression
          Level Detection Framework Using Machine Learning
        </h1>

        <p>
          S.o.S. Computer Science and IT,
          Pt. Ravishankar Shukla University,
          Raipur (C.G.)
        </p>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="card">
          <h2>About Depression</h2>

          <p>
            Depression is a serious mental health disorder
            affecting mood, thoughts, and behavior.
            It can lead to emotional and physical problems.
          </p>

          <h3>About Research</h3>

          <p>
            This project is developed for research purposes
            in Computer Science and Information Technology.
          </p>

          <h3>University</h3>

          <p>
            School of Studies in Computer Science & IT
            <br />
            Pt. Ravishankar Shukla University,
            Raipur (C.G.)
          </p>
        </div>
      </section>

      {/* QUIZ */}
      <DepressionQuiz />

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="card">
          <h2>Contact</h2>

          <p>Email: anitasahu@gmail.com</p>

          <p>For research use only</p>
        </div>
      </section>
    </>
  );
}
