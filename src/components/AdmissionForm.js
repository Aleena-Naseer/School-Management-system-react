import React, { useState, useEffect } from 'react';

const AdmissionForm = ({ addStudent, editingStudent, setEditingStudent, showForm, onCancel }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    email: '',
    contactNumber: '',
    gradeLevel: '',
    address: '',
    additionalInfo: ''
  });

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (showForm) {
      setIsVisible(true);
    }
  }, [showForm]);

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
      setIsVisible(true);
    } else {
      setFormData({
        fullName: '',
        dateOfBirth: '',
        email: '',
        contactNumber: '',
        gradeLevel: '',
        address: '',
        additionalInfo: ''
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(formData);
    setFormData({
      fullName: '',
      dateOfBirth: '',
      email: '',
      contactNumber: '',
      gradeLevel: '',
      address: '',
      additionalInfo: ''
    });
    setIsVisible(false);
  };

  const handleCancel = () => {
    setFormData({
      fullName: '',
      dateOfBirth: '',
      email: '',
      contactNumber: '',
      gradeLevel: '',
      address: '',
      additionalInfo: ''
    });
    setEditingStudent(null);
    setIsVisible(false);
    if (onCancel) {
      onCancel();
    }
  };

  return (
    <div className={`card ${isVisible ? 'form-visible' : ''}`}>
      <div className="card-header bg-primary text-white">
        <h5 className="card-title mb-0">
          {editingStudent ? 'Edit Student' : 'Student Admission Form'}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="dateOfBirth" className="form-label">Date of Birth</label>
            <input
              type="date"
              className="form-control"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="contactNumber" className="form-label">Contact Number</label>
            <input
              type="tel"
              className="form-control"
              id="contactNumber"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="gradeLevel" className="form-label">Grade Level</label>
            <select
              className="form-select"
              id="gradeLevel"
              name="gradeLevel"
              value={formData.gradeLevel}
              onChange={handleChange}
              required
            >
              <option value="">Select Grade Level</option>
              <option value="Kindergarten">Kindergarten</option>
              <option value="Grade 1-5">Grade 1-5</option>
              <option value="Grade 6-8">Grade 6-8</option>
              <option value="Grade 9-12">Grade 9-12</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="address" className="form-label">Address</label>
            <textarea
              className="form-control"
              id="address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="mb-3">
            <label htmlFor="additionalInfo" className="form-label">Additional Information</label>
            <textarea
              className="form-control"
              id="additionalInfo"
              name="additionalInfo"
              rows="3"
              value={formData.additionalInfo}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="d-grid gap-2 d-md-flex justify-content-md-end">
            <button
              type="button"
              className="btn btn-secondary me-md-2"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {editingStudent ? 'Update Student' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdmissionForm;