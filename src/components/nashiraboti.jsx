import React from "react";
import nashi from "../assets/nashi.svg";
import left from "../assets/left.svg";
import right from "../assets/right.svg";
import gt from "../assets/gt.svg";
import pur from "../assets/pur.svg";
import f8 from "../assets/f8.svg";
import f812 from "../assets/f812.svg";

function nashiraboti() {
  return (
    <div className=" nashiraboti container">
      <h1>Наши работы</h1>

      <div className="nazvaniya">
        <div>
          <img src={nashi} alt="motor rasmi bor" />
          <div className="rabot">Название работы</div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna Lorem ipsum
            dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna
          </p>
        </div>
        <div>
          <img src={nashi} alt="motor rasmi bor" />
          <div className="rabot">Название работы</div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna Lorem ipsum
            dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna
          </p>
        </div>
        <div>
          <img src={nashi} alt="motor rasmi bor" />
          <div className="rabot">Название работы</div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna Lorem ipsum
            dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna
          </p>
        </div>
      </div>

      <div className="arrow">
        <img src={left} alt="chap arrow" />
        <img src={right} alt="o'ng arrow" />
      </div>
      <h1 className="spis">Список моделей</h1>

      {/* spisok Modellar */}
      <div className="cars">
        <div className="moshin">
          <img src={gt} alt="bu yerda avtamobil rasmi bor" />
          <div>
            <span>GTC4LUSSO</span>2016-2020
          </div>
        </div>

        <div className="moshin">
          <img src={pur} alt="bu yerda avtamobil rasmi bor" />
          <div>
            <span>PUROSANGUE</span>2022
          </div>
        </div>
        <div className="moshin">
          <img src={f8} alt="bu yerda avtamobil rasmi bor" />
          <div>
            <span>F8</span>2019
          </div>
        </div>
        <div className="moshin">
          <img src={f812} alt="bu yerda avtamobil rasmi bor" />
          <div>
            <span>812</span>2017
          </div>
        </div>
      </div>
      <div className="arrow">
        <img src={left} alt="chap arrow" />
        <img src={right} alt="o'ng arrow" />
      </div>
    </div>
  );
}

export default nashiraboti;
