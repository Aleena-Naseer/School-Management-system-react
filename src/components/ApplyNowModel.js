import React, { useState, useEffect } from 'react';

const ApplyNowModal = ({ show, onClose, addStudent, editingStudent, setEditingStudent }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    email: '',
    contactNumber: '',
    gradeLevel: '',
    address: '',
    additionalInfo: ''
  });

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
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
    onClose();
    setFormData({
      fullName: '',
      dateOfBirth: '',
      email: '',
      contactNumber: '',
      gradeLevel: '',
      address: '',
      additionalInfo: ''
    });
  };

  const handleCancel = () => {
    setEditingStudent(null);
    setFormData({
      fullName: '',
      dateOfBirth: '',
      email: '',
      contactNumber: '',
      gradeLevel: '',
      address: '',
      additionalInfo: ''
    });
    onClose();
  };

  if (!show) return null;

  return (
    <div className="modal-backdrop show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal show d-block" tabIndex="-1">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">
                {editingStudent ? 'Edit Student Application' : 'Apply for Admission'}
              </h5>
              <button type="button" className="btn-close btn-close-white" onClick={handleCancel}></button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="fullName" className="form-label">Full Name *</label>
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

                  <div className="col-md-6 mb-3">
                    <label htmlFor="dateOfBirth" className="form-label">Date of Birth *</label>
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
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="email" className="form-label">Email Address *</label>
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

                  <div className="col-md-6 mb-3">
                    <label htmlFor="contactNumber" className="form-label">Contact Number *</label>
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
                </div>

                <div className="mb-3">
                  <label htmlFor="gradeLevel" className="form-label">Grade Level *</label>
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
                  <label htmlFor="address" className="form-label">Address *</label>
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
                    placeholder="Any special requirements or additional information..."
                  ></textarea>
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingStudent ? 'Update Application' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyNowModal;