import React from 'react';
import style from '../../../styles/Comon.module.css'
import style_2 from '../../../styles/Congratulation_second.Round.module.css'
import Image from "next/image";
import Logo2 from '../../../public/logo-2.png'
import Bheem from '../../../public/bheem-2.png'
import Lolly from "../../../public/lolly.png"
const SecondRound = () => {
  return (<div className="container">
            <div className={style.main_wrapper}>
                    <div className={` ${style.wrapper1} ${style_2.wrapper1}`}>
                        <div className={`${style.logo} ${style_2.logo}`}>
                            <Image  src={Logo2} width={262} height={153}  alt="logo-2" />
                        </div>
                    </div>
                    <div className={` ${style.wrapper2} ${style_2.wrapper2}`}>
                    <div className={style_2.title_wrapper_second}>
                           <div className={style_2.lolly_pack}>
                                  <div className='c-tx-white w-100'>
                                    <p className={`${style_2.pr_title} text-white text-center f-900  text-uppercase`}>Lolly Pack</p>
                                    <Image src={Lolly} width="80px" height="80px" alt ='' />
                               </div>
                           </div>
                            <div className={`${style.languageselectot_title} ${style_2.languageselectot_title}`}>
                                <h1 className={`${style.title} ${style_2.title}`}>CONGRATULATIONS!</h1>
                                <h2 className={`c-tx-white h1 ${style.sub_title} ${style_2.sub_title}`} >You get a chance to win a Prize from Rasna</h2>
                            </div>
                      </div>
                      <div className={`${style.content_banner} ${style_2.content_banner}`}>
                        <div className={style.text_left}>
                          <h3 className={`${style.text_first} hammer-font`}>Time</h3>
                          <h3  className={`${style.text_second} hammer-font`}>Taken</h3>
                          <h3 className={`${style.text_third} hammer-font`}>00:12</h3>
                        </div>
                        <div className={style.text_right}>
                          <h3 className={`${style_2.text_first} hammer-font`}>Completed</h3>
                          <h3  className={`${style_2.text_second} hammer-font`}>Round</h3>
                          <h3 className={`${style_2.text_third} hammer-font`}>2</h3>
                         </div>
                        <div className={style.img_wrapper}>
                          <Image  src={Bheem} />
                        </div>
                      </div>
                      <div className={`${style.bottom_content} ${style_2.bottom_banner}`}>
                        <h4 className={`c-tx-white mb-0 ${style.bottom_text}`}>
                           AYUSH, YOU ARE QUALIFIED FOR NEXT ROUND.
                        <br/>NEXT ROUND IN 02….
                        </h4>
                      </div>
                    </div>
            </div>
          </div>
          );
};

export default SecondRound;
