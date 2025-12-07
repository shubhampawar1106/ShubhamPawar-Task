import React from "react";
import "./Footer.scss";
import { Container, Row, Col } from "react-bootstrap";
import FooterLogo from "../assets/footer-logo.png"
import instaIcon from "../assets/instagram-icon.png"
import youtubeIcon from "../assets/youtube-icon.png"
import twitter from "../assets/twitter.png"
import discord from "../assets/discord.png"
import telegram from "../assets/telegram.png"

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-skew-bg"></div>

      <Container className="footer-content">
        <Row>
    
          <Col md={4} className="footer-col">
            <div className="footer-logo"><img src={FooterLogo} alt="" /></div>
            <p className="footer-desc">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout.
            </p>
          </Col>

    
          <Col md={2} className="footer-col">
            <h5 className="footer-title">Platform</h5>
            <ul>
              <li>Casino</li>
              <li>Sportsbook</li>
              <li>FAQ</li>
            </ul>
          </Col>

       
          <Col md={3} className="footer-col">
            <h5 className="footer-title">About us</h5>
            <ul>
              <li>About Us</li>
              <li>Privacy Policy</li>
              <li>Terms and Conditions</li>
              <li>How To Play</li>
            </ul>
          </Col>

       
          <Col md={3} className="footer-col">
            <h5 className="footer-title">Contact</h5>
            <ul className="contact-mail">
              <li>Support: <a> support@bitsky.com</a></li>
              <li>Partners: <a> partners@bitsky.com</a></li>
              <li>Legal: <a>legal@bitsky.com</a></li>
            </ul>

            <div className="social-icons">
            <a href="#"> <img src={telegram} alt="" /></a>
            <a href="#"> <img src={discord} alt="" /></a>
            <a href="#"> <img src={twitter} alt="" /></a>
            <a href="#"> <img src={instaIcon} alt="" /></a>
            <a href="#"> <img src={youtubeIcon} alt="" /></a>
            </div>
          </Col>
        </Row>

        <hr className="purple-line" />

        <p className="copyright">
          2024 Bitsky.bet, All Rights Reserved
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
