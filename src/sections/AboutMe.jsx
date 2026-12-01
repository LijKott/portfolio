import "../styles/global.css";
import "./AboutMe.css"

function AboutMe() {
  return (
    <div id="about" className="about-container">
      <div className="about-box">
        <h1 className="Header"><b>About me</b></h1>
        <p>I'm Elijah Kotter, a senior at Richfield High School who also takes college classes through Snow College. I moved to Richfield from Denver when I was five, and I've been programming since I was a kid. I started with Lua in Roblox Studio because I wanted to make my own games, and I never really stopped.</p>
        <p>Right now I'm comfortable with HTML, CSS, JavaScript, Java, and Python, and most of my learning time goes into Rust, C/C++, and GDScript. I think Rust is the future of programming languages. Learning C and C++ alongside it helps a lot, because it shows me what problems Rust was built to fix.</p>
        <p>In February 2025 I was a Top 20 finalist in the Tim Draper High School Utah Entrepreneur Challenge with StudySensei, an AI study app that makes practice tests and flashcards and adapts to how you learn. I didn't win, so I put the app on hold until I'm better with React, the framework I want to build it in. I'm also a winner of NCWIT's Aspirations in Computing High School Award.</p>
        <p>Most of my real-world experience comes from Kotter Data LLC, an IT business my dad and I registered for the Draper competition. I run it day to day. Most of the work is for Kotter Tax and Accounting, where I take care of their devices and software problems, and if they get a physical server I'll be the one managing it. From January to May 2026 I also interned at Monroe Mountain Marketing. There I updated websites for their clients and rebuilt the Sevier CTE website, which got submitted to become the official site.</p>
        <p>At home I run a homelab on an Ubuntu server that hosts my websites and apps, and right now I'm setting up my own mail server for elijahkott.com. I've applied to the University of Utah and its Honors College, and I'm hoping to keep building things there.</p>
      </div>
    </div>
  )
}

export default AboutMe
