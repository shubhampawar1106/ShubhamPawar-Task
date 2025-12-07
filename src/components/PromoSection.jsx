import React from "react";
import "./PromoSection.scss";
import Character1 from "../assets/Character1.png";
import CharacterGirl from "../assets/Girl-Character 1.png";
import PokerMan from "../assets/poker-man.png"
import BackgroundFixed from "./Background-fixed"
import PlaycardBG from "../assets/play-cardBg.png"
import PromocardBG1 from "../assets/promo-cardBG1.png"
import PromocardBG2 from "../assets/promo-cardBG2.png"

const PromoSection = () => {
  return (
    <section className="promo-section">
      <div className="promo-container">

        
        <div className="promo-row">

         <div className="promo-card-wrap">
          <div className="promo-card" style={{ backgroundImage: `url(${PromocardBG1})` }}>
            <img src={Character1} className="char-img" alt="Character" />
            <div className="content">
              <h2 className="promo-title">Refer Your Friend<br />and Earn Rewards!</h2>
              <p>
                Refer your friends and enjoy exclusive bonuses and discounts.
              </p>
              <button className="play-btn">Play Now</button>
            </div>
          </div>
          </div>

        <div className="promo-card-wrap">
            <div className="promo-card opp-promo"  style={{ backgroundImage: `url(${PromocardBG2})` }}>
                <div className="content">
                    <h2 className="promo-title">Where the excitement<br />knows no bounds</h2>
                    <p>
                        Experience unparalleled joy with our exclusive perks, from high-stakes
                        adventures to unforgettable triumphs!
                    </p>
                    <button className="play-btn">Play Now</button>
                </div>
                <img src={Character1} className="char-img" alt="Character" />
            </div>
        </div>
        </div>

        {/* --- BOTTOM TILTED CARD --- */}
        <div className="bottom-card"  style={{ backgroundImage: `url(${PlaycardBG})` }}>
          <img src={PokerMan} className="dealer-img" alt="Dealer" />
          <div className="trapezium-button-wrap">
          <button className="trapezium-button">Play Off Market Games</button>.
          </div>
        </div>

      </div>
    </section>
  );
};

export default PromoSection;
