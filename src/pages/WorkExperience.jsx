import experienceData from "../constants/Experience";
import ScrollBox from "../components/layout/ScrollBox";
import "../styles/ExperienceTimeline.scss";

// One accent colour per entry (cycles if there are more entries than colours)
const ACCENTS = ["#7ab800", "#0085c3", "#f2af00", "#ce1126", "#6e2585"];

const toLines = (text) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const toBullets = (text) => toLines(text).map((line) => line.replace(/^-\s*/, ""));

function WorkExperience() {
  return (
    <>
      <header className="relative">
        <h1>Work Experience :</h1>
      </header>

      <ScrollBox as="ol" className="exp-timeline">
        {experienceData.map((experience, index) => (
          <li
            key={`${experience.role}-${experience.date}`}
            className={`exp-item ${index % 2 === 0 ? "exp-item--right" : "exp-item--left"}`}
            style={{ "--accent": ACCENTS[index % ACCENTS.length], "--i": index }}
          >
            <span className="exp-dot" aria-hidden="true">
              {index === 0 ? "✓" : "●"}
            </span>
            <article className="exp-card">
              <time className="exp-date">{experience.date}</time>
              <h4 className="exp-role">
                {toLines(experience.role).map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h4>
              <ul className="exp-points">
                {toBullets(experience.description).map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ScrollBox>
    </>
  );
}

export default WorkExperience;
