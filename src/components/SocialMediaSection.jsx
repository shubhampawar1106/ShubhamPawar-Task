import React from "react";
import "./SocialMediaSection.scss";


import YoutubeIcon from "../assets/YouTube.png";
import InstagramIcon from "../assets/Instagram.png";
import TwitchIcon from "../assets/Twitch.png";
import FacebookIcon from "../assets/Facebook.png";
import WhatsappIcon from "../assets/WhatsApp.png";
import TiktokIcon from "../assets/TikTok.png";
import Scocialbg from "../assets/socail-mediaBG.png";

const socials = [
    { icon: YoutubeIcon, label: "Youtube" },
    { icon: InstagramIcon, label: "Instagram" },
    { icon: TwitchIcon, label: "Twitch" },
    { icon: FacebookIcon, label: "Facebook" },
    { icon: WhatsappIcon, label: "WhatsApp" },
    { icon: TiktokIcon, label: "Tik Tok" },
];

const SocialMediaSection = () => {
    return (
        <div className="social-wrapper container">
            <div className="social-tab"><button>Social Media</button> </div>
            <div className="social-card" style={{ backgroundImage: `url(${Scocialbg})` }}>
                <div className="follow-text"><h4>FOLLOW US ON &gt;&gt;</h4></div>
                <div className="row social-grid">
                    {socials.map((s, index) => (
                        <div className="col-12 col-sm-6 col-md-4 mb-3" key={index}>
                            <div className="social-box">
                                <img src={s.icon} alt={s.label} className="icon-img" />
                                <a className="socail-links" href="#">{s.label}</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SocialMediaSection;
