import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();
    const handleNavigate = () =>{
        navigate('/users');
    }
  return (
    <div className="flex items-center justify-center min-h-screen">
      <button onClick = {handleNavigate}
        className="text-xl text-green-500 items-center"> Go to users </button>
    </div>
  );
};

export default Home;
