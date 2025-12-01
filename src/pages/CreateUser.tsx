import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CreateUser = () => {
  const [users, setUsers] = useState([]);
const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
})

  const navigate = useNavigate();
  const location = useLocation();

  const previousUsers = location.state?.users || [];
  
  
//   const handleCreateUser = () => {
//     const name = prompt("Enter new user:");
//     if (!name) return;
//     const newUser = { id: new Date().getTime().toString(), name };
//     setUsers([...users, newUser]);
//     console.log(users);
//   };

  const handleChange = (e) =>{
    setForm({...form, [e.target.name]: e.target.value});
  }

  const handleSubmit = (e) =>{
    e.preventDefault()

    const newUser = {
        id: Math.random(),
        name: form.name,
        email:form.email,
        phone:form.phone
    }
    navigate('/', {state : {users : [...prevUsers, newUser]}});
  }
  return (
    <div>
      <h1> Create New User</h1>
      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input type="text" value={form.name} name="name" className=" border-2 border-solid" onChange={handleChange} />
        <label>Email</label>
        <input type="text" value={form.email} name="email" className="border-2 border-solid" onChange={handleChange}/>
        <label>Phone</label>
        <input type="phone" value={form.phone} name="phone" className="border-2 border-solid" onChange={handleChange}/>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default CreateUser;
