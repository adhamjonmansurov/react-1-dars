import React from "react";
import local from "../assets/local.svg";
import call from "../assets/call.svg";
import mail from "../assets/mail.svg";
import telegram from "../assets/telegram.svg";
import whatsapp from "../assets/whatsapp.svg";

function contakt() {
  return (
    <div className="contakt container">
      <div className="texts">
        <h1>Контакты</h1>
        <div className="contakts">
          <div>
            <img src={local} alt=""></img>
            <span>
              <h3>Наш адрес:</h3>
              <h4>Россия, г. Москва, улица Пушкина, дом 1, корпус 2</h4>
            </span>
          </div>
          <div>
            <img src={call} alt=""></img>
            <span>
              <h3>Номер телефона</h3>
              <h4>+7 (999) 999-09-90</h4>
            </span>
          </div>
          <div>
            <img src={mail} alt=""></img>
            <span>
              <h3>Наш E-mail</h3>
              <h4>example.email@gmail.com</h4>
            </span>
          </div>
        </div>
        <h2>Мы в социальных сетях</h2>
        <div className="call-images">
          <img src={whatsapp} alt="img" />
          <img src={telegram} alt="img" />
        </div>
      </div>
      {/* zayavka */}
      <div class="zayavka-modal">
        <h1>Оставьте заявку</h1>
        <p>Заполните форму и мы Вам перезвоним!</p>

        <input type="text" placeholder="Ваше имя" />

        <div class="select-wrapper">
          <select>
            <option value="" disabled selected hidden>
              Выберите интересующую услугу
            </option>
            <option>Детейлинг</option>
            <option>Полировка</option>
            <option>Химчистка</option>
            <option>Бронирование плёнкой</option>
            <option>Керамическое покрытие</option>
          </select>
          <span class="select-chevron">&#8964;</span>
        </div>

        <div class="phone-wrapper">
          <div class="flag-ru">
            <span class="s1"></span>
            <span class="s2"></span>
            <span class="s3"></span>
          </div>
          <span class="chevron-small">&#8964;</span>
          <span class="phone-code">+7</span>
          <input type="tel" placeholder="(999) 999-99-99" />
        </div>

        <button class="modal-btn">ОТПРАВИТЬ</button>

        <p class="agreement">
          Оставляя заявку, вы даете согласие на
          <br />
          обработку персональных данных
        </p>
      </div>
    </div>
  );
}

export default contakt;
