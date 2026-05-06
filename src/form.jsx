import { useState } from "react"

function Form({ setName, setAbout, setSkills, setProjects, setPhoto,
  setEmail, setMobile, setLinkedin, setGithub, setShowPreview }) {

  const [projectList, setProjectList] = useState([{ title: "", description: "", link: "" }]);
  const [skillInput, setSkillInput] = useState("");
  const [skillList, setSkillList] = useState([]);

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter" && skillInput.trim()) {
      setSkillList([...skillList, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (index) => setSkillList(skillList.filter((_, i) => i !== index));

  const handleProjectChange = (index, field, value) => {
    const updated = [...projectList];
    updated[index][field] = value;
    setProjectList(updated);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = () => {
    setSkills(skillList);
    setProjects(projectList);
    setShowPreview(true);
  };

  return (
    <div className="form-container">
      <h2>Portfolio Builder</h2>

      <div className="form-section">
        <label>Full Name</label>
        <input type="text" placeholder="e.g. Neethu Priya" onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="form-section">
        <label>About You</label>
        <textarea placeholder="Write a short bio..." rows={3} onChange={(e) => setAbout(e.target.value)} />
      </div>

      <div className="form-row">
        <div className="form-section">
          <label>Gmail</label>
          <input type="email" placeholder="you@gmail.com" onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="form-section">
          <label>Mobile</label>
          <input type="text" placeholder="+91 9999999999" onChange={(e) => setMobile(e.target.value)} />
        </div>
      </div>

      <div className="form-row">
        <div className="form-section">
          <label>LinkedIn URL</label>
          <input type="text" placeholder="linkedin.com/in/yourname" onChange={(e) => setLinkedin(e.target.value)} />
        </div>
        <div className="form-section">
          <label>GitHub URL</label>
          <input type="text" placeholder="github.com/yourname" onChange={(e) => setGithub(e.target.value)} />
        </div>
      </div>

      <div className="form-section">
        <label>Profile Photo</label>
        <input type="file" accept="image/*" onChange={handlePhotoUpload} />
      </div>

      <div className="form-section">
        <label>Skills — press Enter to add</label>
        <input
          type="text"
          placeholder="e.g. React"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          onKeyDown={handleSkillKeyDown}
        />
        <div className="tags">
          {skillList.map((skill, i) => (
            <span key={i} className="tag">
              {skill} <span onClick={() => removeSkill(i)}>×</span>
            </span>
          ))}
        </div>
      </div>

      <div className="form-section">
        <label>Projects</label>
        {projectList.map((project, index) => (
          <div key={index} className="project-box">
            <span>Project {index + 1}</span>
            <input type="text" placeholder="Title" value={project.title}
              onChange={(e) => handleProjectChange(index, "title", e.target.value)} />
            <textarea placeholder="Description" rows={2} value={project.description}
              onChange={(e) => handleProjectChange(index, "description", e.target.value)} />
            <input type="text" placeholder="GitHub / Live Link" value={project.link}
              onChange={(e) => handleProjectChange(index, "link", e.target.value)} />
            {projectList.length > 1 && (
              <button className="remove-btn" onClick={() => setProjectList(projectList.filter((_, i) => i !== index))}>
                Remove
              </button>
            )}
          </div>
        ))}
        <button className="add-btn" onClick={() => setProjectList([...projectList, { title: "", description: "", link: "" }])}>
          + Add Project
        </button>
      </div>

      <button className="generate-btn" onClick={handleGenerate}>Generate Portfolio ✨</button>
    </div>
  );
}

export default Form