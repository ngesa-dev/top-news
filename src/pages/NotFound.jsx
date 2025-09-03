// src/pages/NotFound.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-whitish-bg px-6">
      <h1 className="text-5xl font-bold text-blueish-text mb-4">404</h1>
      <p className="text-lg text-black mb-6">
        Oops! The page you are looking for doesn’t exist.
      </p>
      <button
        onClick={() => {
          navigate("/");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="bg-blueishbutton-bg px-6 py-2 rounded text-black hover:bg-greenishbutton-bg transition-colors"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default NotFound;
