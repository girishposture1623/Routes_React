import React from "react";

import { useNavigate } from "react-router-dom";

const Navbar2 = () => {
  let navigate = useNavigate();
  return (
    <div>
      <button
        onClick={() => {
          navigate("/");
        }}
        className="bg-emerald-700 rounded cursor-pointer px-5 m-4 py-2 active:scale-95"
      >
        Return to home page
      </button>
      <button
        onClick={() => {
          navigate(-1);
        }}
        className="bg-emerald-700 rounded cursor-pointer px-5 m-4 py-2 active:scale-95"
      >
        Back
      </button>
      <button
        onClick={() => {
          navigate(+1);
        }}
        className="bg-emerald-700 rounded cursor-pointer px-5 m-4 py-2 active:scale-95"
      >
        Next
      </button>
    </div>
  );
};

export default Navbar2;
