import React from 'react';

const FacultySection = () => {
  const facultyMembers = [
    {
      id: 1,
      name: "Mr. John Smith",
      subject: "Mathematics & Physics",
      image: "image.PNG",
      experience: "15 years of teaching experience",
      qualification: "M.Sc. in Mathematics",
      philosophy: "I believe in making complex concepts simple and accessible to all students through real-world applications."
    },
    {
      id: 2,
      name: "Ms. Sarah Johnson",
      subject: "English Literature",
      image: "image5.PNG",
      experience: "12 years of teaching experience",
      qualification: "M.A. in English Literature",
      philosophy: "My teaching philosophy centers on developing critical thinking through literature and empowering students to find their unique voice."
    },
    {
      id: 3,
      name: "Dr. Michael Chen",
      subject: "Chemistry & Biology",
      image: "image4.PNG",
      experience: "18 years of teaching experience",
      qualification: "Ph.D. in Chemistry",
      philosophy: "I aim to foster scientific curiosity and encourage hands-on experimentation to help students understand the wonders of the natural world."
    },
    {
      id: 4,
      name: "Ms. Emily Davis",
      subject: "Computer Science",
      image: "iamge3.PNG",
      experience: "10 years of teaching experience",
      qualification: "M.S. in Computer Science",
      philosophy: "I empower students to become creators of technology, not just consumers, through coding and innovative thinking."
    },
    {
      id: 5,
      name: "Mr. David Wilson",
      subject: "History & Social Studies",
      image: "image2.PNG",
      experience: "14 years of teaching experience",
      qualification: "M.A. in History",
      philosophy: "I help students connect past events with present realities to develop informed perspectives as global citizens."
    },
    {
      id: 6,
      name: "Ms. Maria Garcia",
      subject: "Arts & Music",
      image: "image1.PNG",
      experience: "16 years of teaching experience",
      qualification: "M.F.A. in Fine Arts",
      philosophy: "I believe every student has creative potential waiting to be discovered through artistic expression and musical exploration."
    }
  ];

  return (
    <section id="faculty" className="py-5 bg-light">
      <div className="container">
        <h2 className="section-title text-center mb-5">Our Faculty</h2>
        <div className="faculty-container">
          {facultyMembers.map((teacher) => (
            <div key={teacher.id} className="faculty-card" data-aos="fade-up" data-aos-delay={teacher.id * 50}>
              <div className="card-inner">
                <div className="card-front">
                  <img 
                    src={`${process.env.PUBLIC_URL}/images/${teacher.image}`}
                    className="faculty-img" 
                    alt={teacher.name} 
                  />
                  <h5>{teacher.name}</h5>
                  <p className="subject">{teacher.subject}</p>
                </div>
                <div className="card-back">
                  <h5>{teacher.name}</h5>
                  <p className="subject">{teacher.subject}</p>
                  <p>{teacher.experience}</p>
                  <p>{teacher.qualification}</p>
                  <p className="quote">"{teacher.philosophy}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FacultySection;