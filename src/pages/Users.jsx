import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen">
      {users.length === 0 ? (
        <button
          onClick={() => navigate("/create-user", { state: { users } })}
          className=""
        >
          + Create User
        </button>
      ) : (
        <div>
          {users &&
            users.map((user) => {
              <p>{user.name}</p>;
              <p>{user.email}</p>;
              <p>{user.phone}</p>;
            })}
        </div>
      )}
    </div>
  );
};

export default Users;
