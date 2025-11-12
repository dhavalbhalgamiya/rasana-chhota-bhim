import React, { useEffect } from "react";
import style from "../../styles/Comon.module.css";
import Image from "next/image";
import Logo2 from "../../public/logo-2.png";
import TitleBack from "../../public/language-title-bg.png";
import Bheem from "../../public/bheem-2.png";
import RightArrow from "../../icons/RightArrow";

const Congretularion = (setShowCongratulation) => {
  useEffect(() => {
    first;

    return () => {
      second;
    };
  }, [third]);

  return (
    <div className="container">
      <div className={style.main_wrapper}>
        <div className={style.wrapper1}>
          <div className={style.logo}>
            <Image src={Logo2} width={262} height={153} alt="logo-2" />
          </div>
        </div>
        <div className={style.wrapper2}>
          <div className={style.languageselectot_title}>
            <h1 className={style.title}>CONGRATULATIONS!</h1>
            <h2 className={`c-tx-white h1 ${style.sub_title}`}>
              You get a chance to win a Prize from Rasna
            </h2>
          </div>
          <div className={style.content_banner}>
            <div className={style.text_left}>
              <h3 className={`${style.text_first} hammer-font`}>Time</h3>
              <h3 className={`${style.text_second} hammer-font`}>Taken</h3>
              <h3 className={`${style.text_third} hammer-font`}>00:12</h3>
            </div>
            <div className={style.text_right}>
              <button className={style.next_button}>
                <div className={style.next_icon}>
                  <RightArrow />
                </div>
                <div className={style.button_text}>Continue</div>
              </button>
            </div>
            <div className={style.img_wrapper}>
              <Image src={Bheem} />
            </div>
          </div>
          <div className={style.bottom_content}>
            <h4 className={`c-tx-white mb-0 ${style.bottom_text}`}>
              AYUSH, YOU ARE QUALIFIED FOR NEXT ROUND.
              <br />
              NEXT ROUND IN 02….
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Congretularion;
