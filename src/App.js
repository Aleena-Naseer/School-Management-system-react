import React, { useState, useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ApplyNowModal from './components/ApplyNowModel';
import StudentsTable from './components/StudentsTable';
import FacultySection from './components/FacultySection';
import VisionSection from './components/VissionSection';
import SubjectsSection from './components/SubjectsSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const admissionSectionRef = useRef(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true
    });
  }, []);

  const addStudent = (student) => {
    if (editingStudent) {

      setStudents(students.map(s => s.id === editingStudent.id ? {...student, id: editingStudent.id} : s));
      setEditingStudent(null);
    } else {

      const newStudent = {
        ...student,
        id: Date.now().toString(),
        applicationDate: new Date().toLocaleDateString()
      };
      setStudents([...students, newStudent]);
    }
    
    setTimeout(() => {
      admissionSectionRef.current?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 300);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  const editStudent = (student) => {
    setEditingStudent(student);
    setShowModal(true);
  };

  const openApplyModal = () => {
    setShowModal(true);
  };

  return (
    <div className="App">
      <Navbar />
      <HeroSection openApplyModal={openApplyModal} />
      

      <section ref={admissionSectionRef} id="admission" className="py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">Admission Process</h2>
          
          <div className="row">
            <div className="col-lg-12 admission-content">
              <div className="admission-intro">
                <h3 className="mb-3">Start Your Journey</h3>
                <p className="mb-4">Join our community of learners in a supportive environment that helps you thrive.</p>
              </div>
              
              <div className="row">
                <div className="col-md-6">
                  <div className="admission-feature">
                    <div className="feature-icon">
                      <i className="bi bi-check-lg"></i>
                    </div>
                    <div className="feature-content">
                      <h5>Personal Evaluation</h5>
                      <p>Individual assessment of each applicant</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="admission-feature">
                    <div className="feature-icon">
                      <i className="bi bi-people"></i>
                    </div>
                    <div className="feature-content">
                      <h5>Diverse Community</h5>
                      <p>Welcoming students from all backgrounds</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="admission-feature">
                    <div className="feature-icon">
                      <i className="bi bi-award"></i>
                    </div>
                    <div className="feature-content">
                      <h5>Scholarships</h5>
                      <p>Financial support for qualified students</p>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="admission-feature">
                    <div className="feature-icon">
                      <i className="bi bi-calendar-check"></i>
                    </div>
                    <div className="feature-content">
                      <h5>Entrance Test</h5>
                      <p>Assessment of academic readiness</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="admission-deadline">
                <h5 className="deadline-title">Application Deadlines</h5>
                <div className="row">
                  <div className="col-6">
                    <p className="mb-1"><strong>Spring:</strong> Jan 15, 2024</p>
                  </div>
                  <div className="col-6">
                    <p className="mb-0"><strong>Fall:</strong> Aug 10, 2024</p>
                  </div>
                </div>
              </div>

  
              {students.length > 0 && (
                <div className="mt-5">
                  <h4 className="mb-4 text-center">Applied Students</h4>
                  <StudentsTable 
                    students={students} 
                    deleteStudent={deleteStudent}
                    editStudent={editStudent}
                  />
                </div>
              )}

              {students.length === 0 && (
                <div className="text-center mt-5">
                  <p className="text-muted">No applications yet. Click "Apply Now" to be the first!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <FacultySection />
      <VisionSection />
      <SubjectsSection />
      <Footer />

      {/* Apply Now Modal */}
      <ApplyNowModal 
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingStudent(null);
        }}
        addStudent={addStudent}
        editingStudent={editingStudent}
        setEditingStudent={setEditingStudent}
      />
    </div>
  );
}

export default App;