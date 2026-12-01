import "../styles/global.css";
import "./Career.css"
import Jobs from "../components/Jobs.jsx"
import useCachedData from "../utils/useCachedData.js"
import { SHEET_ID, fetchSheet, splitSkills } from "../utils/googleSheets.js"

// Used until the "Career" tab in the Google Sheet has jobs in it
const defaultJobs = [
  {
    companyName: "Kotter Data",
    timeWorked: "May 29, 2024 - Present",
    description: "I am the COO and CTO of Kotter Data. I do IT work for Kotter Tax and Accounting.",
    skills: ["Leadership", "Business"],
    imageUrl: "https://msgsndr-private.storage.googleapis.com/companyPhotos/50107f2e-35f7-49d4-a15c-231e0284161d.png",
    altText: "Kotter Data",
  },
  {
    companyName: "Monroe Mountain Marketing",
    linkedinHandle: "monroe-mountain-marketing",
    timeWorked: "Jan 13, 2026 - Present",
    description: "I'm currently working as an intern at Monroe Mountain Marketing or MMM. This internship is part of a class I am taking for school at Richfield High School.",
    skills: ["Leadership", "Marketing", "Business"],
    imageUrl: "https://msgsndr-private.storage.googleapis.com/companyPhotos/50107f2e-35f7-49d4-a15c-231e0284161d.png",
    altText: "Monroe Mountain Marketing",
  },
  {
    companyName: "Kotter Dash",
    timeWorked: "Dec 3, 2025 - May 22, 2026",
    description: "I started a Business for an entrepreneurship class. I did a local doordash business where I would deliever food to those a part of Richfield High. I made a few orders and made a profit of 130 dollars. It was a great introduction to the business world.",
    skills: ["Business", "Leadership"],
    imageUrl: "./KotterDashLogo.png",
    altText: "Kotter Dash Logo",
  },
];

// Column names match LinkedIn's "Positions.csv" data export, plus a few extra ones
async function loadJobs() {
  const rows = await fetchSheet("Career");
  return rows.map((row) => ({
    companyName: row["Company Name"],
    linkedinHandle: row["LinkedIn Handle"] || undefined,
    timeWorked: row["Started On"] + " - " + (row["Finished On"] || "Present"),
    description: row["Description"],
    skills: splitSkills(row["Skills"]),
    imageUrl: row["Image"],
    altText: row["Company Name"],
  }));
}

function Career() {
  const sheetJobs = useCachedData("career-sheet-" + SHEET_ID, loadJobs, 10 * 60 * 1000);
  const jobs = sheetJobs && sheetJobs.length ? sheetJobs : defaultJobs;

  return (
    <div id="career" className="career-container">
      <div className="career-box">
        <h1 className="Header"><b>Career</b></h1>
        {jobs.map((job) => (
          <Jobs
            key={job.companyName + job.timeWorked}
            companyName={job.companyName}
            linkedinHandle={job.linkedinHandle}
            timeWorked={job.timeWorked}
            description={job.description}
            skills={job.skills}
            imageUrl={job.imageUrl}
            altText={job.altText}
          />
        ))}
      </div>
    </div>
  )
}

export default Career
