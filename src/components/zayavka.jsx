import React from "react";
import motor from "../assets/zayavka.svg";

function zayavka() {
  return (
    <div className="zayavka container">
      <img src={motor} alt="" />
      <div className="texts">
        Чтобы узнать точную стоимость работ, <br />
        <span> запишитесь на бесплатную консультацию</span>
      </div>
      <div className="form-bar">
        <div className="input-wrapper">
          <input type="text" className="input-field" placeholder="Ваше имя" />
        </div>

        {/* Telefon */}
        <div className="phone-wrapper">
          <div className="flag-select">
            <div className="flag-ru">
              <span className="s1" />
              <span className="s2" />
              <span className="s3" />
            </div>
            <span className="chevron">▾</span>

            <div className="country-dropdown">
              <div className="country-option">
                <div className="flag-ru">
                  <span className="s1" />
                  <span className="s2" />
                  <span className="s3" />
                </div>
                Россия <span className="code">+7</span>
              </div>
            </div>
          </div>

          <span className="phone-code">+7</span>
          <input
            type="tel"
            className="phone-input"
            placeholder="(999) 999-99-99"
          />
        </div>

        {/* Tugma */}
        <button className="btn-submit">ЗАПИСАТЬСЯ</button>
      </div>
      <p>Оставляя заявку, вы даете согласие на обработку персональных данных</p>
    </div>
  );
}

export default zayavka;
