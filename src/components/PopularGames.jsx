import React from "react";
import "./PopularGames.scss";
import BackgroundFixed from "./Background-fixed";
import HitRoute from "../assets/hit-route.png"
import LuckyMama from "../assets/lucky-mama.png"
import LuckyDama from  "../assets/lucky-dama.png"
import LuckyBlue from "../assets/lucky-blue.png"
import LuckNMagic from "../assets/luck-n-magic.png"

const gameData = [
  {
    title: "HIT THE ROUTE",
    img: HitRoute,
  },
  {
    title: "LUCKY DAMA MUERTA",
    img: LuckyMama,
  },
  {
    title: "LUCKY DAMA MUERTA",
    img: LuckyDama,
  },
  {
    title: "LUCKY BLUE",
    img: LuckyBlue,
  },
  {
    title: "LUCK & MAGIC",
    img: LuckNMagic,
  },
  {
    title: "HELLO EASTER",
    img: LuckyBlue,
  },
  {
    title: "JOGO DO BICHO",
     img: LuckyMama,
  },
  {
    title: "JOKER QUEEN",
    img: HitRoute,
  },
  {
    title: "JOURNEY FLIRT",
     img: LuckyDama,
  },
  {
    title: "LADY WOLF MOON",
   img: LuckyBlue,
  },
];

const PopularGames = () => {
  return (
      
          <div className="container">
              <div className="popular-games">
                  <div className="title-wrap">
                      <h2 className="title">Popular Games</h2>
                  </div>

                  <div className="games-grid">
                      {gameData.map((game, index) => (
                          <div className="game-card" key={index}>
                              <div className="game-image">
                                  <img src={game.img} alt={game.title} />
                              </div>

                              {/* <h3 className="game-title">{game.title}</h3> */}

                           <div className="play-btn-wrap">  <button className="play-bttn">Play Now</button></div> 
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      
  );
};

export default PopularGames;
