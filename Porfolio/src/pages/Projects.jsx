import React from 'react';

function Projects() {
  const projects = [
    {
      title: "CNN Alzheimer's Diagnosis",
      description: "Developed an interpretable GNN and CNN model in PyTorch for Alzheimer's disease diagnosis, focusing heavily on balancing high predictive accuracy with model explainability.",
      github: "https://github.com/manasareddys2505/cnn-alzheimers-diagnosis"
    },
    {
      title: "AI Feature Detection & Wastewater Prediction",
      description: "Implemented Machine Learning models including ANN and CNN to predict industrial wastewater pollution levels and detect aerospace features for DRDO applications.",
      github: "https://github.com/manasareddys2505/ai-feature-detection-and-wastewater-prediction"
    },
    {
      title: "Global Health Data NLP Monitor",
      description: "Conducted NLP-based sentiment analysis on large-scale social media data to identify and visualize global COVID-19 trends. (Internal Academic Project)",
      github: "#" // No link was provided for this one in the resume
    }
  ];

  return (
    <div className="projects-page">
      <h1 className="page-title">Work & Projects</h1>
      <p className="page-subtitle">A showcase of my machine learning models and research applications.</p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            
            {project.github !== "#" ? (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                View Repository
              </a>
            ) : (
              <span className="btn" style={{ backgroundColor: '#ccc', cursor: 'not-allowed', color: '#666' }}>
                Code Private
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;