import React from 'react';

function Home() {
  const skills = [
    "Python", "C", "SQL", "MATLAB", "PyTorch", "scikit-learn", 
    "NumPy", "pandas", "Matplotlib", "Computer Vision"
  ];

  return (
    <div className="home-page">
      <h1 className="page-title">Hello, I'm S. Manasa Reddy</h1>
      <p className="page-subtitle">Artificial Intelligence Engineering Student at Mahindra University</p>

      <div className="profile-grid">
        {}
        <div className="left-column">
          <div className="card">
            {}
            <img src="./images/manasa.png" alt="S. Manasa Reddy" className="profile-image" />
            
            <h2 className="section-title">Contact</h2>
            <ul className="contact-list">
              <li><strong>Email:</strong> smanasa0525@gmail.com</li>
              <li><strong>University Email:</strong> se23uari106@mahindrauniversity.edu.in</li>
              <li><strong>Phone:</strong> +91 6281028930</li>
              <li><strong>Location:</strong> Room No: 50, Satpura, Mahindra Ecole Centrale, Bahadurpally, Hyderabad - 500043</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Bio, Skills & Experience */}
        <div className="right-column">
          <div className="card" style={{ marginBottom: '30px' }}>
            <h2 className="section-title">About Me</h2>
            <p style={{ marginBottom: '20px' }}>
              I am a B.Tech student majoring in Artificial Intelligence, expected to graduate in May 2027. I am deeply interested in computer vision, neural networks, and developing AI models for healthcare and aerospace applications. I enjoy tackling complex datasets to build highly accurate and explainable machine learning architectures.
            </p>

            <h2 className="section-title" style={{ marginTop: '20px' }}>Technical Skills</h2>
            <div className="skills-container">
              {skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Experience & Education</h2>
            <div style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px' }}>Intern - Defence Research & Development Laboratory (DRDL)</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Exploring computer vision techniques for surveillance systems.</p>
            </div>
            
            <div>
              <h3 style={{ fontSize: '18px' }}>B.Tech in Artificial Intelligence</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Mahindra Ecole Centrale | Aug 2023 - May 2027</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;