import React from 'react';
import style from '../../styles/Comon.module.css'
import style_2 from '../../styles/Congratulation_second.Round.module.css'
import Image from "next/image";
import Logo2 from '../../public/logo-2.png'
import LoseBheem from "../../public/lose.png"
const Lose = () => {
  return <div><div className="container">
  <div className={style.main_wrapper}>
          <div className={` ${style.wrapper1} ${style_2.wrapper1}`}>
              <div className={`${style.logo} ${style_2.logo}`}>
                  <Image  src={Logo2} width={262} height={153}  alt="logo-2" />
              </div>
          </div>
          <div  className={`${style.wrapper2} ${style_2.wrapper2}`}>
              <div className={style_2.losetitle}>
                  <h1 className={`c-tx-white ${style_2.wrong_title} hammer-font`}>Wrong</h1>
                  <h2 className={`c-tx-yellow ${style_2.answer_title} hammer-font`} >Answer!!!</h2>
              </div>
            <div className={`${style.content_banner} ${style_2.content_banner}`}>
              <div className={style.text_left}>
                <h3 className={`${style.text_first} ${style_2.lose_text_first}   hammer-font`}>Time</h3>
                <h3  className={`${style.text_second} ${style_2.lose_text_first} hammer-font`}>Taken</h3>
                <h3 className={`${style.text_third} hammer-font`}>00:12</h3>
              </div>
              <div className={style.text_right}>
              <h3  className={`${style_2.failed_first_text} hammer-font`}>Round</h3> 
                <h3 className={`${style_2.failed_second_text}   hammer-font`}>Failed</h3>
               </div>
              <div className={`${style.img_wrapper} ${style_2.lose_img_wrapper}`}>
                <Image  src={LoseBheem} width={132} height={350} alt='chota bheem'/>
              </div>
            </div>
            <div className={`${style.bottom_content} justify-content-center`}>
                  <h2 className={` mb-0 ${style_2.third_bottom_text}`}>
                     YOU WERE ALMOST THERE! <br/>BETTER LUCK NEXT TIME!!   
                  </h2>
            </div>
          </div>
  </div>
</div> </div>;
};

export default Lose;
