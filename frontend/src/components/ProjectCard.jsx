import React from "react";

export default function ProjectCard({ project }) {
  const imgUrl = project.image ? `${process.env.REACT_APP_API_BASE || "http://localhost:4000"}/${project.image}` : "";

  return (
    <div style={{ width: 300, border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
      {imgUrl && <img src={imgUrl} alt={project.name} style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 6 }} />}
      <h3>{project.name}</h3>
      <p style={{ minHeight: 60 }}>{project.description}</p>
      <button disabled>Read More</button>
    </div>
  );
}
