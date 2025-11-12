import Image from "next/image";
import React, { useEffect } from "react";
import style from "styles/Quiz.module.css";
import Bheem from "public/language_selction.png";
import TitleBack from "public/round-title.png";

const Question = ({
  selectedOption,
  setSelectedOption,
  roundIndex,
  questionTab,
  question,
  options,
}) => {
  return (
    <>
      <div className={style.languageselectot_title}>
        <Image
          src={TitleBack}
          width={515}
          height={210}
          alt="title-background"
        />
        <div className={style.round_wrapper}>
          <h3 className={style.text_ct}>Round </h3>
          <h4 className={style.text_ct_subround}>
            {roundIndex >= 0 ? `${roundIndex + 1}/3` : `1/3`}
          </h4>
        </div>
        <div className={style.title_wrapper}>
          <h1 className="din-alter-font f-700">
            Q.{questionTab}
            {question}
          </h1>
        </div>
      </div>
      <div className={style.questioncontent}>
        <div className={style.left_wrap}>
          <Image src={Bheem} width="255px" height="450px" alt="bheem 2" />
        </div>
        <div className={style.right_wrap}>
          {/* <div className="">
            <h4 className={style.time_taken_font}>Time Taken</h4>
            <h3 className={style.time}>00:12</h3>
          </div> */}
          <ul className={style.option_list}>
            <li className={style.active}>
              <button
                className={selectedOption === "a" ? style.active : ""}
                onClick={() => setSelectedOption("a")}
              >
                <div className={style.option_text}>{options?.a}</div>
                <div className={style.option_number}>A</div>
              </button>
            </li>
            <li>
              <button
                className={selectedOption === "b" ? style.active : ""}
                onClick={() => setSelectedOption("b")}
              >
                {options?.b}
                <div className={style.option_number}>B</div>
              </button>
            </li>
            <li>
              <button
                className={selectedOption === "c" ? style.active : ""}
                onClick={() => setSelectedOption("c")}
              >
                {options?.c}
                <div className={style.option_number}>C</div>
              </button>
            </li>
            <li>
              <button
                className={selectedOption === "d" ? style.active : ""}
                onClick={() => setSelectedOption("d")}
              >
                {options?.d}
                <div className={style.option_number}>D</div>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Question;
