import SkillSets from "../components/ui/SkillSets";
import ScrollBox from "../components/layout/ScrollBox";

function Skills() {
  return (
    <div>
      <header className="relative">
        <h1>Skills :</h1>
      </header>
      <ScrollBox>
        <SkillSets />
      </ScrollBox>
    </div>
  );
}

export default Skills;
