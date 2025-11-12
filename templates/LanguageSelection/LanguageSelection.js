import React, { useEffect, useState } from "react";
import style from "../../styles/Language.module.css";
import Image from "next/image";
import { useRouter } from "next/router";
import Logo2 from "../../public/logo-2.png";
import TitleBack from "../../public/language-title-bg.png";
import Bheem from "../../public/language_selction.png";
import RightArrow from "../../icons/RightArrow";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedLanguage } from "store/appSlice";

const LanguageSelection = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { selectedLanguage } = useSelector((state) => state.app);
  const [language, setLanguage] = useState(selectedLanguage || "english");

  useEffect(() => {
    localStorage.setItem("language", "english");
  }, []);

  const handleLanguageSelection = (language) => {
    setLanguage(language);
    dispatch(setSelectedLanguage(language));
    localStorage.setItem("language", language);
  };

  const handleContinue = () => {
    router.push("registration");
  };

  return (
    <div>
      <div>
        <div className="container">
          <div className={style.main_wrapper}>
            <div className={style.wrapper1}>
              <div className={style.logo}>
                <Image src={Logo2} width={600} height={330} alt="logo-2" />
              </div>
            </div>
            <div className={style.wrapper2}>
              <div className={style.languageselectot_title}>
                <Image
                  src={TitleBack}
                  width={500}
                  height={200}
                  alt="title-background"
                />
                <div className={style.title_wrapper}>
                  <h1 className="din-alter-font f-700">Choose Your Language</h1>
                </div>
              </div>
              <div className={style.languagecontent}>
                <div className={style.left_wrap}>
                  <Image
                    src={Bheem}
                    width="255px"
                    height="450px"
                    alt="bheem 2"
                  />
                </div>
                <div className={style.right_wrap}>
                  <ul className={style.language_list}>
                    <li>
                      <button
                        className={language === "english" ? style.active : ""}
                        onClick={() => handleLanguageSelection("english")}
                      >
                        English
                      </button>
                    </li>
                    <li>
                      <button
                        className={language === "hindi" ? style.active : ""}
                        onClick={() => handleLanguageSelection("hindi")}
                      >
                        Hindi
                      </button>
                    </li>
                    <li>
                      <button
                        className={language === "tamil" ? style.active : ""}
                        onClick={() => handleLanguageSelection("tamil")}
                      >
                        Tamil
                      </button>
                    </li>
                    <li>
                      <button
                        className={language === "telugu" ? style.active : ""}
                        onClick={() => handleLanguageSelection("telugu")}
                      >
                        Telugu
                      </button>
                    </li>
                    <li>
                      <button
                        className={language === "kannada" ? style.active : ""}
                        onClick={() => handleLanguageSelection("kannada")}
                      >
                        Kannada
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
              <div className={style.submit_btn}>
                <button
                  className={`custom-button ${style.continue}`}
                  onClick={handleContinue}
                >
                  Continue
                  <div className={style.arrow}>
                    <RightArrow />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelection;
