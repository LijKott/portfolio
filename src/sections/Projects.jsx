import "../styles/global.css";
import "./Projects.css"
import ProjectComp from "../components/ProjectComp.jsx"
import useCachedData from "../utils/useCachedData.js"

const GITHUB_USER = "LijKott";

// Gets my public repos plus every language each one uses
async function loadRepos() {
  const res = await fetch("https://api.github.com/users/" + GITHUB_USER + "/repos?sort=updated&per_page=100");
  if (!res.ok) throw new Error("GitHub request failed");
  const repos = (await res.json()).filter((repo) => !repo.fork && repo.name != GITHUB_USER);

  return Promise.all(repos.map(async (repo) => {
    const langRes = await fetch(repo.languages_url);
    const languages = langRes.ok ? Object.keys(await langRes.json()) : [repo.language];

    // Languages first, then topics, without repeats like "Rust" and "rust"
    const skills = [];
    for (const skill of [...languages, ...(repo.topics || [])]) {
      if (skill && !skills.some((s) => s.toLowerCase() == skill.toLowerCase())) skills.push(skill);
    }

    return {
      id: repo.id,
      name: repo.name,
      link: repo.html_url,
      description: repo.description,
      skills: skills,
    };
  }));
}

function Projects() {
  const repos = useCachedData("github-projects", loadRepos) || [];

  return (
    <div id="projects" className="projects-container">
      <div className="projects-box">
        <h1 className="Header"><b>Projects</b></h1>
        {repos.map((repo) => (
          <ProjectComp
            key={repo.id}
            projectName={repo.name}
            link={repo.link}
            description={repo.description || "No description yet."}
            skills={repo.skills}
            imageUrl={"./readme-shots/" + repo.name + ".png"}
            fallbackImageUrl={"https://opengraph.githubassets.com/1/" + GITHUB_USER + "/" + repo.name}
            altText={repo.name + " image"}
          />
        ))}
      </div>
    </div>
  )
}

export default Projects
