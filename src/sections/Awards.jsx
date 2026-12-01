import "../styles/global.css";
import "./Awards.css"
import Award from "../components/Award.jsx"
import useCachedData from "../utils/useCachedData.js"
import { SHEET_ID, fetchSheet, splitSkills } from "../utils/googleSheets.js"

// Reads the "Awards" tab: Award Name | Description | Skills | Image
async function loadAwards() {
  const rows = await fetchSheet("Awards");
  return rows.map((row) => ({
    awardName: row["Award Name"],
    description: row["Description"],
    skills: splitSkills(row["Skills"]),
    imageUrl: row["Image"],
    altText: row["Award Name"],
  }));
}

function Awards() {
  const awards = useCachedData("awards-sheet-" + SHEET_ID, loadAwards, 10 * 60 * 1000) || [];

  return (
    <div id="awards" className="awards-container">
      <div className="awards-box">
        <h1 className="Header"><b>Awards</b></h1>
        {awards.map((award) => (
          <Award
            key={award.awardName}
            awardName={award.awardName}
            description={award.description}
            skills={award.skills}
            imageUrl={award.imageUrl}
            altText={award.altText}
          />
        ))}
      </div>
    </div>
  )
}

export default Awards
