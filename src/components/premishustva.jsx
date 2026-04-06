import React from "react";
import one from "../assets/1.svg";
import two from "../assets/2.svg";
import three from "../assets/3.svg";
import four from "../assets/4.svg";
import five from "../assets/5.svg";
import six from "../assets/6.svg";
import seven from "../assets/7.svg";
import eight from "../assets/8.svg";
import cup from "../assets/cup.svg";
import oil from "../assets/engine.svg";
import vaqt from "../assets/vaqt.svg";
import horsebg from '../assets/horsebg.svg'


function premishustva() {
  return (
    <div className="premishestva container">
      <h1>Наши услуги</h1>
      <p>Снизу мы предоставили список наших услуг по разделам:</p>
      <div className="xizmatlar">
        <img className="horsebg" src={horsebg} alt="" />
        <div>
          <img src={one} alt="" />
          <p>ТЕХ.ОБСЛУЖИВАНИЕ</p>
        </div>
        <div>
          <img src={two} alt="" />
          <p>ДИАГНОСТИКА</p>
        </div>
        <div>
          <img src={three} alt="" />
          <p>ХОДОВАЯ ЧАСТЬ</p>
        </div>
        <div>
          <img src={four} alt="" />
          <p>ТРАНСМИССИЯ</p>
        </div>
        <div>
          <img src={five} alt="" />
          <p>ДВИГАТЕЛЬ</p>
        </div>
        <div>
          <img src={six} alt="" />
          <p>ВЫХЛОПНАЯ СИСТЕМА</p>
        </div>
        <div>
          <img src={eight} alt="" />
          <p>РУЛЕВОЕ УПРАВЛЕНИЕ</p>
        </div>
        <div>
          <img src={seven} alt="" />
          <p>ТОПЛИВНАЯ СИСТЕМА</p>
        </div>
      </div>
      {/* pochemu section */}
      <h2>Почему стоит выбрать нас</h2>

      <div className="pochemu">
        <div>
          <img src={cup} alt="" />
          <h3>Заголовок преимущества</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna{" "}
          </p>
        </div>
        <div>
          <img src={oil} alt="" />
          <h3>Заголовок преимущества</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna{" "}
          </p>
        </div>
        <div>
          <img src={vaqt} alt="" />
          <h3>Заголовок преимущества</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna{" "}
          </p>
        </div>
      </div>
    </div>
  );
}

export default premishustva;
