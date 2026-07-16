import React,{useState} from 'react'

const Register = () => {

  const [formData, setFormData]= useState({
    name : "",
    email: "",
    password : "",
    contact : "",
  })

  const handleSumbit =(e) =>{

    e.preventDefault();
    console.log(formData);
  }

  const handleChange = (e) =>{
    setFormData({...formData,[e.target.name] : e.target.value});

  
  }
  return (
    <>
    <div className='row'>
      <div className='col-md-4'></div>
        <div className='col-md-4 bg-secondary  text-white"'>
        <form onSubmit={handleSumbit}>
          <h2>Register</h2>
          <input type="text" placeholder='Enter your name' className='form-control mb-2' name='name' value={formData.name} onChange={handleChange}/>
        
          <input type="email" placeholder='Enter your email' className='form-control mb-2' name='email' value={formData.email} onChange={handleChange}/>

          <input type="password" placeholder='Enter your password' className='form-control mb-2' name='password' value={formData.password} onChange={handleChange}/>
          
          <input type="text" placeholder='Enter your phone number' className='form-control mb-2' name='contact' value={formData.contact} onChange={handleChange}/>
          
          
          <button className='btn btn-primary'>Register</button>
        </form>
      </div>
      <div className='col-md-4'></div>
    </div>
    </>
  )
}

export default Register
