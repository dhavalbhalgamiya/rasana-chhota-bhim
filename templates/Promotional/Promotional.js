import React ,{ useEffect } from 'react';
import style from '../../styles/Promotional.module.css'
import Image from "next/image";
import LOGO from '../../public/logo.png'
import PriceQuizz from "../../icons/PriceQuizz"
import Winprice from "../../icons/WinPrice"
import Round from "../../public/round.png"
import Tablet from "../../public/tablet.png"
import Lolly from "../../public/lolly.png"
import Bheem from '../../public/chracter_1.png'
import { useRouter } from "next/router";
const Promotional = () => {
  const router = useRouter();

  useEffect(() => {
    setTimeout(() => {
      router.push("/language-selection");
    }, 5000);
  }, [router]);

  return <div>
     
          <div className="container">
          <div className={style.promotional_banner}>
                    <div className={style.wrapper1}>
                    <div className={style.logo_wrapper}>
                        <Image src={LOGO} width={700} height={400} alt="sdbvjksbjbvjbl"   />
                    </div>
                    </div>
                    <div className={style.wrapper2}>
                        <div className={style.content}>
                            <div className={style.image_1}>
                                <PriceQuizz />
                            </div>
                            <div className={style.image_2}>
                            <Winprice />
                            </div>
                            <div className={style.bheem}>
                            <Image  width="400px" height="520px"   src={Bheem} alt="bheem" />
                            </div>
                        </div>
                        <div>
                        <div className={style.bottom_tablet}>
                            <div className={style.bottom_tablet_wrapper}>
                                <div className='c-tx-white'>
                                    <h3 className={`${style.pr_title} mb-0 text-white text-center f-900 text-uppercase`}>Tablet</h3>
                                    <Image src={Tablet } alt ='' width="200px" />
                                </div>
                            </div>
                        </div>
                    <div className={style.bottom_lollypack}>
                        <div className={style.bottom_tablet_wrapper}>
                            <div className='c-tx-white'>
                                <h6 className={`${style.pr_title} text-white text-center f-900  text-uppercase`}>Lolly Pack</h6>
                                <Image src={Lolly} alt ='' />
                            </div>
                       </div>
                    </div>
                    </div>
                  
                    </div>
                </div>
          </div>
  </div>;
};

export default Promotional;