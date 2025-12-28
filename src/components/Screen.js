import React from "react";
import "./css/screen.css";

import SideMenu from "./SideMenu";
import MusicMenu from "./MusicMenu";
import AllSongs from "./AllSongs";
import Artists from "./Artists";
import Albums from "./Albums";
import Coverflow from "./Coverflow";
import Games from "./Games";
import Settings from "./Settings";

const Screen = ({
  currentScreen,
  activeMainMenuItem,
  activeMusicMenuItem,
}) => {
  return (
    <div id="screen">
      {currentScreen === "menu" && (
        <SideMenu activeItemInMenu={activeMainMenuItem} />
      )}

      {currentScreen === "musicMenu" && (
        <MusicMenu activeItemInMenu={activeMusicMenuItem} />
      )}

      {currentScreen === "allSongs" && <AllSongs />}
      {currentScreen === "artists" && <Artists />}
      {currentScreen === "albums" && <Albums />}

      {currentScreen === "coverflow" && <Coverflow />}
      {currentScreen === "games" && <Games />}
      {currentScreen === "settings" && <Settings />}
    </div>
  );
};

export default Screen;
