import React from "react";
import map from "../assets/map.svg";
import local from "../assets/lokatsiya.svg";
import ferrari from "../assets/ferraritext.svg";
import logo from "../assets/logo2.svg";

function footer() {
  return (
    <div className="footer">
      <div className="map">
        <img src={map} alt="" />
        <img className="local" src={local} alt="" />
      </div>

      <div className="footer-text container">
        <div className="left">
          <img src={ferrari} alt="" />
          <p>© 2023 Company name</p>
          <h5>Все права защищены</h5>
        </div>
        <nav>
          <a href="#">Услуги</a>
          <a href="#">Преимущества</a>
          <a href="#">Наши работы</a>
          <a href="#">Контакты</a>
        </nav>
        <div className="right">
          <span>
            <img src={logo} alt="" />
            <p>Наверх</p>
          </span>
          <p className="tx">Политика конфиденциальности</p>
        </div>
      </div>
    </div>
  );
}

export default footer;
