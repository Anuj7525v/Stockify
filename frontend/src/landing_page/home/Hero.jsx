import React from "react";
import homeHero from "../../img/homeHero.png";

function Hero() {
  return (
    <>
      <div className="container p-5 mb-5">
        <div className="row text-center">
            <img  className=" mb-5" src={homeHero} alt="hero_Image"/>
         
         <h1 className="mt-5">Invest in everything</h1>
         <p>
          Online platform to invest in stocks, derivatives, mutual funds, and
          more
         </p>
         <button className="p-2 btn btn-primary fs-5 mb-5"
          style={{width:"20%", margin:"0 auto"}}>Signup Now</button>
        </div>
      </div>
    </>
  );
}

export default Hero;
