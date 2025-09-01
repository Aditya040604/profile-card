import "./App.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "advanced",
    color: "red",
  },
  {
    skill: "Python",
    level: "advanced",
    color: "darkgreen",
  },
  {
    skill: "React",
    level: "intermediate",
    color: "lightgreen",
  },
  {
    skill: "Java",
    level: "beginner",
    color: "yellowgreen",
  },
  {
    skill: "github",
    level: "intermediate",
    color: "orangered",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );
}

function Intro() {
  return (
    <div>
      <h1>Monkey King</h1>
      <p>
        Full-stack web developer and teacher at udemy. When not coding or
        preparing a course, I like to play board games, to cook (and eat), or to
        just enjoy the portuguese sun at the beach.
      </p>
    </div>
  );
}

function Skill({ skill }) {
  let emoji = null;
  if (skill.level === "beginner") emoji = "👶";
  else if (skill.level === "intermediate") emoji = "👍";
  else emoji = "💪";
  return (
    <div className="skill" style={{ backgroundColor: skill.color }}>
      <p>
        {skill.skill}
        <span role="img" aria-label="sheep">
          {emoji}
        </span>
      </p>
    </div>
  );
}

function SkillList() {
  return (
    <ul className="skill-list">
      {skills.map((skill) => (
        <li>
          <Skill skill={skill} />
        </li>
      ))}
    </ul>
  );
}
function Avatar() {
  return (
    <img className="avatar" src="./src/assets/profile.jpg" alt="Profile Pic" />
  );
}

export default App;
