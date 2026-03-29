import React, {useContext} from "react";
import "./Podcast.scss";
import {podcastSection} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Podcast() {
  const {isDark} = useContext(StyleContext);

  return (
    <div className="main podcast-section">
      {/* Header */}
      <div className="podcast-header">
        <h1 className="podcast-header-title">{podcastSection.title}</h1>

        <p
          className={
            isDark
              ? "dark-mode podcast-header-subtitle"
              : "subTitle podcast-header-subtitle"
          }
        >
          {podcastSection.subtitle}
        </p>
      </div>

      {/* Podcast Player */}
      <div className="podcast-player">
        <iframe
          title="Podcast"
          scrolling="no"
          loading="lazy"
          src="https://www.podbean.com/player-v2/?i=q5f2p-1a84c4e-pb&from=pb6admin&share=1&download=1&rtl=0&fonts=Arial&skin=c73a3a&font-color=ffffff&logo_link=episode_page&btn-skin=3ab278"
        ></iframe>
      </div>
    </div>
  );
}
