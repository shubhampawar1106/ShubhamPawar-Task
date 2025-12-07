import React from "react";
import bgFix from "../assets/Banner-stay.png";
import "./BackgroundFixed.scss";

const BackgroundFixed = ({ children }) => {
  return (
    <div
      className="background-fixed"
      style={{ backgroundImage: `url(${bgFix})` }}
    >
      <div className="bg-overlay" />
      <div className="content-wrapper">
        {children}
      </div>
    </div>
  );
};

export default BackgroundFixed;
