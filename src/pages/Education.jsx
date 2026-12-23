import { educationData, awardsData } from "../constants/Education";
import ScrollBox from "../components/layout/ScrollBox";

function Education() {
  return (
    <div className="relative z-10">
      <header className="relative">
        <h1>Education &amp; Awards :</h1>
      </header>

      <ScrollBox className="grid gap-8 md:grid-cols-2 px-6 md:px-12 pt-4 pb-8">
        {/* Education */}
        <div>
          <h2 className="edu-heading">🎓 Education</h2>
          <div className="flex flex-col gap-4">
            {educationData.map((item) => (
              <div key={item.level} className={`edu-card ${item.color}`}>
                <div className="edu-card__level">{item.level}</div>
                <div className="edu-card__inst">{item.institution}</div>
                <div className="edu-card__score">Score: {item.score}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Awards */}
        <div>
          <h2 className="edu-heading">🏆 Achievements &amp; Awards</h2>
          <div className="flex flex-col gap-4">
            {awardsData.map((award) => (
              <div key={`${award.title}-${award.year ?? award.badge}`} className="award-card">
                <span className="award-card__year">{award.year ?? award.badge}</span>
                <span className="award-card__title">{award.title}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollBox>
    </div>
  );
}

export default Education;
