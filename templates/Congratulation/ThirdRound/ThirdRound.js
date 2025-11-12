import React from 'react';
import style from '../../../styles/Comon.module.css'
import style_2 from '../../../styles/Congratulation_second.Round.module.css'
import Image from "next/image";
import Logo2 from '../../../public/logo-2.png'
import TitleBack from '../../../public/language-title-bg.png'
import Bheem from '../../../public/bheem-2.png'
import RightArrow from '../../../icons/RightArrow';
import Tablet from "../../../public/tablet.png"
const ThirdRound = () => {
  return (<div className="container">
            <div className={style.main_wrapper}>
                    <div className={` ${style.wrapper1} ${style_2.wrapper1}`}>
                        <div className={`${style.logo} ${style_2.logo}`}>
                            <Image  src={Logo2} width={262} height={153}  alt="logo-2" />
                        </div>
                    </div>
                    <div className={style.wrapper2}>
                        <div className={`${style.languageselectot_title}`}>
                            <h1 className={`${style.title}`}>CONGRATULATIONS!</h1>
                            <h2 className={`c-tx-white h1 ${style_2.winner_title} hammer-font`} >Winner</h2>
                        </div>
                      <div className={`${style.content_banner} ${style_2.content_banner}`}>
                        <div className={style.text_left}>
                          <h3 className={`${style.text_first} ${style_2.thirdtext_first} hammer-font`}>Time</h3>
                          <h3  className={`${style.text_second} ${style_2.thirdtext_second} hammer-font`}>Taken</h3>
                          <h3 className={`${style.text_third} hammer-font`}>00:12</h3>
                        </div>
                        <div className={style.text_right}>
                          <h3 className={`${style_2.text_first} hammer-font`}>Completed</h3>
                          <h3  className={`${style_2.text_second} hammer-font`}>Round</h3>
                          <h3 className={`${style_2.text_third} hammer-font`}>3</h3>
                         </div>
                        <div className={style.img_wrapper}>
                          <Image  src={Bheem} />
                        </div>
                      </div>
                      <div className={`${style.bottom_content} ${style_2.bottom_banner}`}>
                        <div className={style_2.tablet}>
                        <div className='c-tx-white'>
                                <h3 className={`${style_2.pr_title_bottom} mb-0 text-white text-center f-900 text-uppercase`}>Tablet</h3>
                                <Image src={Tablet } alt ='' width="200px" />
                            </div>
                        </div>
                        <div className={`${style_2.bottom_banner_content}`}>
                            <h2 className={`c-tx-white mb-0 ${style_2.third_bottom_text}`}>
                         You are Qualified to Win Tablet from Rasna
                           
                            </h2>
                        </div>
                      </div>
                    </div>
            </div>
          </div>
          );
};

export default ThirdRound;
