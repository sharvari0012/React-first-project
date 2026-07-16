import React, { useState } from "react";

const Login = () => {

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-md-4"></div>

          <div className="col-md-4 bg-secondary text-white p-4 rounded">
            <form onSubmit={handleSubmit}>
              <h2 className="text-center mb-4">Login</h2>

              <input type="email" placeholder="Enter your email" className="form-control mb-3" name="email" value={formData.email} onChange={handleChange}/>

              <input type="password" placeholder="Enter your password" className="form-control mb-3" name="password" value={formData.password} onChange={handleChange}/>

              <button className="btn btn-primary w-100">
                Login
              </button>
            </form>
          </div>

          <div className="col-md-4"></div>
        </div>
      </div>
    </>
  );
};

export default Login;