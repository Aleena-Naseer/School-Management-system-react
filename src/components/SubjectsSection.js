import React from 'react';

const SubjectsSection = () => {
  const subjects = [
    {
      id: 1,
      icon: "bi-calculator",
      emoji: "🔢",
      title: "Mathematics",
      description: "Comprehensive math curriculum covering arithmetic, algebra, geometry, calculus, and statistics with real-world applications."
    },
    {
      id: 2,
      icon: "bi-book",
      emoji: "📚",
      title: "English Language & Literature",
      description: "Developing communication skills, critical analysis of literature, creative writing, and public speaking abilities."
    },
    {
      id: 3,
      icon: "bi-flask",
      emoji: "🧪",
      title: "Science",
      description: "Hands-on exploration of biology, chemistry, physics, and environmental science with modern laboratory facilities."
    },
    {
      id: 4,
      icon: "bi-globe",
      emoji: "🌍",
      title: "Social Studies",
      description: "Exploring history, geography, civics, and economics to understand societies and develop global citizenship."
    },
    {
      id: 5,
      icon: "bi-laptop",
      emoji: "💻",
      title: "Computer Science",
      description: "Learning programming, digital literacy, and computational thinking to prepare for the technology-driven world."
    },
    {
      id: 6,
      icon: "bi-palette",
      emoji: "🎨",
      title: "Arts & Music",
      description: "Developing creative expression through visual arts, music theory, performance, and artistic appreciation."
    }
  ];

  return (
    <section id="subjects" className="py-5" style={{backgroundColor: '#f8f9fa'}}>
      <div className="container">
        <h2 className="section-title text-center mb-5">Subjects Offered</h2>
        <div className="row g-4">
          {subjects.map((subject, index) => (
            <div key={subject.id} className="col-md-6 col-lg-4">
              <div className="card h-100 subject-card p-3">
                <div className="text-center d-flex flex-column h-100">
                  {/* Bootstrap Icon with emoji fallback */}
                  <div style={{fontSize: '2.5rem', marginBottom: '1rem'}}>
                    <i className={`bi ${subject.icon}`} style={{color: '#0a3d62'}}></i>
                    {/* If icons don't show, uncomment below line */}
                    {/* <span>{subject.emoji}</span> */}
                  </div>
                  <h5 style={{color: '#0a3d62', fontWeight: '600', marginBottom: '1rem'}}>
                    {subject.title}
                  </h5>
                  <p className="card-text flex-grow-1" style={{color: '#666', lineHeight: '1.6'}}>
                    {subject.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SubjectsSection;