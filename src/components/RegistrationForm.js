import React, { useState } from 'react';

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    // password: '',
    // gender: '',
    // agreed: false
  });

  const handleChange = (e) => {
    // console.log("target:", e.target.name);
    
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  };

  const handleSubmit = (e) => {
     e.preventDefault();
     console.log(formData);
     const payload = {
      name: formData.name,
      email: formData.email,
     }
         //  api call
  };

  return (
    <div className="container mt-5" style={{width: "500px"}}>
      <h2 className="text-center mb-4">Registration Form</h2>
      <form onSubmit={handleSubmit} className="p-4 border rounded shadow-sm bg-light">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value=""
            required
          />
        </div> */}

        {/* <div className="mb-3">
          <label className="form-label">Gender</label>
          <select
            className="form-select"
            name="gender"
            value={formData}
            required
          >
            <option value="">Select...</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="prefer_not_to_say">Prefer not to say</option>
          </select>
        </div> */}

        {/* <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            name="agreed"
            checked={false}
          />
          <label className="form-check-label">
            I agree to the terms and conditions
          </label>
        </div> */}

        <button type="submit" className="btn btn-primary w-100">
          Register
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;
