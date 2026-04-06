import React from "react";
import logo from "../assets/logo.svg";
import whatsapp from "../assets/whatsapp.svg";
import telegram from "../assets/telegram.svg";

function header() {
  return (
    <header className="container">
      <div className="logo">
        <img src={logo} alt="" />
      </div>
      <nav>
        <a href="#">Услуги</a>
        <a href="#">Преимущества</a>
        <a href="#">Наши работы</a>
        <a href="#">Контакты</a>
      </nav>
      <div className="calls">
        <h2>+7 (999) 999-09-90</h2>
        <span>
          <img src={whatsapp} alt="" />
          <img src={telegram} alt="" />
        </span>
      </div>
    </header>
  );
}

export default header;
