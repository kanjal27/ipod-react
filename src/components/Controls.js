import "./css/controls.css";
import leftArrow from "./images/left-arrow.png";
import rightArrow from "./images/right-arrow.png";
import bottomArrow from "./images/arrow-pointing-downwards.png";

function Controls({ onRotate, onOk, onMenu }) {
  return (
    <section id="controls">
      <div id="wheel">
        {/* MENU */}
        <span
          id="menu-button"
          className="buttons"
          style={{ top: 20 }}
          onClick={onMenu}
        >
          Menu
        </span>

        {/* LEFT = UP */}
        <img
          className="buttons"
          draggable="false"
          src={leftArrow}
          alt="left"
          style={{ left: 13, width: 40 }}
          onClick={() => onRotate("left")}
        />

        {/* RIGHT = DOWN */}
        <img
          className="buttons"
          draggable="false"
          src={rightArrow}
          alt="right"
          style={{ right: 13, width: 40 }}
          onClick={() => onRotate("right")}
        />

        {/* BOTTOM (optional scroll) */}
        <img
          className="buttons"
          draggable="false"
          src={bottomArrow}
          alt="bottom"
          style={{ bottom: 13, width: 30, height: 37 }}
        />

        {/* OK */}
        <div id="ok-button" onClick={onOk}>
          <b>OK</b>
        </div>
      </div>
    </section>
  );
}

export default Controls;

