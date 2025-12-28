import React, { useState } from "react";
import Screen from "./components/Screen";
import Controls from "./components/Controls";
import "./App.css";

const mainMenuItems = ["coverflow", "music", "games", "settings"];
const musicMenuItems = ["allSongs", "artists", "albums"];

function App() {
  const [currentScreen, setCurrentScreen] = useState("menu");

  const [activeMainMenuItem, setActiveMainMenuItem] = useState("coverflow");
  const [activeMusicMenuItem, setActiveMusicMenuItem] = useState("allSongs");

  /* ROTATION */
  const handleRotate = (direction) => {
    if (currentScreen === "menu") {
      const index = mainMenuItems.indexOf(activeMainMenuItem);
      const next =
        direction === "right"
          ? (index + 1) % mainMenuItems.length
          : (index - 1 + mainMenuItems.length) % mainMenuItems.length;

      setActiveMainMenuItem(mainMenuItems[next]);
    }

    if (currentScreen === "musicMenu") {
      const index = musicMenuItems.indexOf(activeMusicMenuItem);
      const next =
        direction === "right"
          ? (index + 1) % musicMenuItems.length
          : (index - 1 + musicMenuItems.length) % musicMenuItems.length;

      setActiveMusicMenuItem(musicMenuItems[next]);
    }
  };

  /* OK BUTTON */
  const handleOk = () => {
    if (currentScreen === "menu") {
      if (activeMainMenuItem === "music") {
        setCurrentScreen("musicMenu");
        setActiveMusicMenuItem("allSongs");
      } else {
        setCurrentScreen(activeMainMenuItem);
      }
      return;
    }

    if (currentScreen === "musicMenu") {
      setCurrentScreen(activeMusicMenuItem);
    }
  };

  /* MENU BUTTON */
  const handleMenu = () => {
    if (
      currentScreen === "allSongs" ||
      currentScreen === "artists" ||
      currentScreen === "albums"
    ) {
      setCurrentScreen("musicMenu");
    } else {
      setCurrentScreen("menu");
    }
  };

  return (
    <div className="app">
      <Screen
        currentScreen={currentScreen}
        activeMainMenuItem={activeMainMenuItem}
        activeMusicMenuItem={activeMusicMenuItem}
      />
      <Controls
        onRotate={handleRotate}
        onOk={handleOk}
        onMenu={handleMenu}
      />
    </div>
  );
}

export default App;
