import React from "react";
import "./Banner.scss";
import { Container, Row, Col,Tooltip,OverlayTrigger } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import bg from "../assets/hero-bg.png";
import slot from "../assets/SlotMachine.png";
import btc2 from "../assets/bitcoin.png";
import btc1 from  "../assets/bitcoin2.png";
// import btc2 from "../../assets/bitcoin-2.png";
// import btc3 from "../../assets/bitcoin-3.png";
import heroTitle from "../assets/banner-title.png"
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

export default function Banner() {
    const navigate = useNavigate();
    const tooltip = (
  <Tooltip id="tooltip">
    <strong>Press!</strong> To go to Account section
  </Tooltip>
);
  return (
      <>
          <section className="banner-section" style={{ backgroundImage: `url(${bg})` }}>
              <Container fluid className="banner-container">

                
                  <Row className="justify-content-center align-items-center">
                      <Col md={6} className="text-center left-banner">
                          <img src={heroTitle} alt="heroTitle" className="img-fluid heroTitle" />
                          <OverlayTrigger placement="right" overlay={tooltip}>
                          <button
                              className="play-btn primary-theme-btn"
                              onClick={() => navigate("/account")}>
                              <span>Play Now</span>
                          </button>
                         </OverlayTrigger>
                      </Col>
                      <Col md={6} >
                          <div className="banner-right">
                              <img src={btc1} className="btc btc-1 img-fluid" alt="bitcoin" />
                              <img src={btc1} className="btc btc-2 img-fluid" alt="bitcoin" />
                              <img src={btc2} className="btc btc-4 img-fluid" alt="bitcoin" />
                              <img src={btc2} className="btc btc-3 img-fluid" alt="bitcoin" />
                              <img src={slot} className="slot-machine" alt="slot machine" />
                          </div>
                      </Col>
                  </Row>
              </Container>
          </section>
          <section className="marquee-slider">
              <div className="arrow-btn-wrap">
                  <div class="arrow-button">
                      <div class="circle"></div>
                      <div class="arrow-inner"></div>
                  </div>
              </div>
              <div className="marquee-container">
                  <div className="marquee">
                      {Array(10)
                          .fill()
                          .map((_, i) => (
                              <span key={i}>
                                  Welcome to <span className="purple-font">Bitsky</span>
                              </span>
                          ))}
                  </div>
              </div>
          </section>
      </>
  );
}
