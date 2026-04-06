import React from "react";
import italy from "../assets/italy.svg";
import king from "../assets/king.svg";
import pastga from "../assets/down.svg";
import car from "../assets/car.svg";
import ferrari from "../assets/ferraribg.png";


function usluga() {
  return (
    <div className="usluga container">
      <div className="usluga-text">
        <h1>Превосходство в обслуживании</h1>
        <h2>Ваша машина в надежных руках!</h2>
      </div>
      <div  className="home">
        <div className="texts">
          <div className="ostavit">ОСТАВИТЬ ЗАЯВКУ</div>
          <div className="haqida">
            <img src={italy} alt="italy" />
            <img src={king} alt="king rasmi bor" />
          </div>
          <a href="#" className="pastga">
            <img src={pastga} alt="" />
            <p>Листайте вниз</p>
          </a>
        </div>

        <div className="car">
          <h1>F812 SUPER</h1>
          <img src={car} alt="" />
          <div className="ferrai">
            <img src={ferrari} alt="" />
          </div>
        </div>
      </div>

    </div>
  );
}

export default usluga;
