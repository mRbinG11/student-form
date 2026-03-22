import { useState } from "react";
import "./StudentForm.css";

export const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    college: "",
    email: "",
    password: "",
    address: "",
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let formErrors = {};

    if (!formData.name) formErrors.name = "Name is required";
    if (!formData.college) formErrors.college = "College is required";
    if (!formData.address) formErrors.address = "Address is required";
    if (!/^[a-z]+$/.test(formData.username))
      formErrors.username = "Username must be lowercase only";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      formErrors.email = "Enter a valid email address";
    if (!formData.password.length >= 8)
      formErrors.password = "Password must be at least 8 characters";

    return formErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formErrors = validateForm();

    if (Object.keys(formErrors).length) setErrors(formErrors);
    else {
      alert("Form submitted successsfully!");
      setFormData({
        name: "",
        username: "",
        college: "",
        email: "",
        password: "",
        address: "",
      });
      setErrors({});
    }
  };

  return (
    <div className="card">
      <h1>Student Registration Form</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">
          Name
          <input
            type="text"
            name="name"
            value={formData.name}
            placeholder="Enter name"
            onChange={handleChange}
            required
          />
          {errors.name && <p className="err">{errors.name}</p>}
        </label>
        <label htmlFor="username">
          Username
          <input
            type="text"
            name="username"
            value={formData.username}
            placeholder="Enter username"
            onChange={handleChange}
          />
          {errors.username && <p className="err">{errors.username}</p>}
        </label>
        <label htmlFor="college">
          College
          <input
            type="text"
            name="college"
            value={formData.college}
            placeholder="Enter college"
            onChange={handleChange}
            required
          />
          {errors.college && <p className="err">{errors.college}</p>}
        </label>
        <label htmlFor="email">
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            placeholder="Enter email"
            onChange={handleChange}
          />
          {errors.email && <p className="err">{errors.email}</p>}
        </label>
        <label htmlFor="password">
          Password
          <input
            type="password"
            name="password"
            value={formData.password}
            placeholder="Enter password"
            onChange={handleChange}
          />
          {errors.password && <p className="err">{errors.password}</p>}
        </label>
        <label htmlFor="address">
          Address
          <input
            type="text"
            name="address"
            value={formData.address}
            placeholder="Enter address"
            onChange={handleChange}
            required
          />
          {errors.address && <p className="err">{errors.address}</p>}
        </label>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};
