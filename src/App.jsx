import { useState } from "react"
import Login from "./Login"
import Form from "./form"
import Preview from "./preview"
import "./App.css"

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [github, setGithub] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [template, setTemplate] = useState("classic");

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light" : "🌙 Dark"}
      </button>

      {!isLoggedIn && <Login setIsLoggedIn={setIsLoggedIn} />}

      {isLoggedIn && !showPreview && (
        <Form
          setName={setName}
          setAbout={setAbout}
          setSkills={setSkills}
          setProjects={setProjects}
          setPhoto={setPhoto}
          setEmail={setEmail}
          setMobile={setMobile}
          setLinkedin={setLinkedin}
          setGithub={setGithub}
          setShowPreview={setShowPreview}
        />
      )}

      {isLoggedIn && showPreview && (
        <Preview
          name={name}
          about={about}
          skills={skills}
          projects={projects}
          photo={photo}
          email={email}
          mobile={mobile}
          linkedin={linkedin}
          github={github}
          template={template}
          setTemplate={setTemplate}
          setShowPreview={setShowPreview}
        />
      )}
    </div>
  );
}

export default App