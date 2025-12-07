import React from "react";
import "./NeonInfoSection.scss";
import BackgroundFixed from "./Background-fixed";
import NeonCardBG1 from "../assets/Neon-cardBG1.png"
import NeonCardBG2 from "../assets/Neon-cardBG2.png"

const NeonInfoSection = () => {
    return (
        <>
            <div className="container">
               
                <div className="neon-section">
                    <div className="neon-card" style={{ backgroundImage: `url(${NeonCardBG1})` }}>
                        <div className="content">
                            <h2>Subscribe to our news!</h2>
                            <p>Please provide your email to receive regular updates on our promotions and tournaments.</p>
                            <input type="email" placeholder="✉  Your Email Address..." className="neon-input" />
                            <button className="neon-btn">Subscribe</button>
                        </div>
                    </div>


                    <div className="neon-card" style={{ backgroundImage: `url(${NeonCardBG2})` }}>
                        <div className="content">
                            <h2>Got any questions?</h2>
                            <p>
                                Visit our FAQ section for comprehensive information on frequently
                                asked questions.
                            </p>

                            <button className="neon-btn">FAQ Page</button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
};

export default NeonInfoSection;
