import React from "react";
import { Navigate } from "react-router-dom";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/" />;
  }

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200">

      <div className="bg-base-100 shadow-2xl rounded-xl p-8 w-[420px]">

        <h1 className="text-4xl font-bold text-center text-pink-600 mb-8">
          My Profile
        </h1>

        <div className="space-y-5">

          <div>
            <h3 className="font-bold">Name</h3>
            <p>{user.name}</p>
          </div>

          <div>
            <h3 className="font-bold">Email</h3>
            <p>{user.email}</p>
          </div>

          <div>
            <h3 className="font-bold">User ID</h3>
            <p className="break-all">{user._id}</p>
          </div>

        </div>

        <button
          onClick={logout}
          className="btn bg-red-600 hover:bg-red-700 text-white w-full mt-8"
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;