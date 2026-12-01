import "../styles/global.css";
import "./ProjectComp.css";
import SkillTag from './SkillTag';

const ProjectComp = ({ projectName, link, description, skills, imageUrl, fallbackImageUrl, altText }) => {
  // If the README screenshot doesn't exist yet, use the backup image
  const showFallback = (e) => {
    if (fallbackImageUrl && e.currentTarget.src != fallbackImageUrl) {
      e.currentTarget.src = fallbackImageUrl;
    }
  };

  return (
    <div className="project-container">
      <img src={imageUrl} alt={altText} onError={showFallback} />
      <div>
        <h2><a href={link}>{projectName}</a></h2>
        <p>{description}</p>
        <div className="skill-tags">
          {skills.map((skill, index) => (
            <SkillTag key={index} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProjectComp
