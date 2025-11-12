import React, { useEffect, useState } from "react";
import style from "../../styles/Quiz.module.css";
import Image from "next/image";
import Logo2 from "../../public/logo-2.png";
import RightArrow from "../../icons/RightArrow";
import Checkmark from "../../icons/Checkmark";
import { useRouter } from "next/router";
import { languagesArray, roundArray } from "lib/validator";
import useUser from "lib/useUser";
import { useDispatch, useSelector } from "react-redux";
import {
  calculateResults,
  getQuizQuestion,
  setAnsOfQuiz,
} from "store/quizSlice";
import Question from "./components/Question";
import { Loader } from "components/Loader";
import { Congratulation } from "templates/Congratulation";
import CheckmarkWhite from "icons/CheckmarkWhite";

const Quiz = () => {
  const { user } = useUser({
    redirectTo: "/",
  });
  const dispatch = useDispatch();
  const router = useRouter();
  const { round } = router.query;
  const { questions, ansOfQuiz } = useSelector((state) => state.quiz);
  const { loading } = useSelector((state) => state.app);
  const { selectedLanguage } = useSelector((state) => state.app);
  const quizQuestions = questions?.response;
  const roundIndex = roundArray?.findIndex((each) => each === round);
  const [questionTab, setQuestionTab] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState("");
  const [selectedOption, setSelectedOption] = useState("");
  const [canSubmit, setCanSubmit] = useState(false);
  const [initialTime, setInitialTime] = useState("");
  const [showCongratulation, setShowCongratulation] = useState(false);

  const question =
    quizQuestions[currentQuestionIndex]?.question[selectedLanguage];
  const options =
    quizQuestions[currentQuestionIndex]?.options[selectedLanguage];
  const questionId = quizQuestions[currentQuestionIndex]?.question_id;

  useEffect(() => {
    if (roundIndex !== -1 && round !== undefined) {
      setCurrentQuestionIndex(roundIndex * 3);
    }
    if (roundIndex === -1 && round !== undefined) {
      router.push("/quiz/round-one");
    }
  }, [router, roundIndex, round]);

  useEffect(() => {
    const language = localStorage.getItem("language");
    const languageIndex = languagesArray.findIndex((each) => each === language);
    const reqBody = {
      question_language: languageIndex + 1,
    };

    if (user?.auth?.token && roundIndex === 0) {
      dispatch(getQuizQuestion(reqBody, user?.auth?.token));
    }
  }, [dispatch, user, roundIndex]);

  useEffect(() => {
    if (ansOfQuiz.length === 2) {
      setCanSubmit(true);
    }
  }, [ansOfQuiz]);

  useEffect(() => {
    const date = new Date();
    setInitialTime(date.getTime());
  }, []);

  const handleContinue = () => {
    dispatch(setAnsOfQuiz({ question_id: questionId, option: selectedOption }));
    setQuestionTab(questionTab + 1);
    setSelectedOption("");
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const handleSubmit = () => {
    dispatch(setAnsOfQuiz({ question_id: questionId, option: selectedOption }));

    const thirdAnswer = {
      question_id: questionId,
      option: selectedOption,
    };

    const date = new Date();
    const timeTaken = date.getTime() - initialTime;
    const reqBody = {
      round_id: roundIndex + 1,
      result_info: [...ansOfQuiz, thirdAnswer],
      round_time: timeTaken.toString(),
    };

    const successCB = () => {
      setShowCongratulation(true);
    };
    const failureCB = () => {};

    dispatch(
      calculateResults(reqBody, user?.auth?.token, successCB, failureCB)
    );
  };

  console.log(showCongratulation);

  return (
    <div>
      {loading ? (
        <Loader
          loading={loading}
          message={
            canSubmit
              ? "Calculating your results..."
              : "Getting questions for you..."
          }
        />
      ) : null}

      {showCongratulation ? (
        <Congratulation setShowCongratulation={setShowCongratulation} />
      ) : null}

      <div>
        <div className="container">
          <div className={style.main_wrapper}>
            <div className={style.wrapper1}>
              <div className={style.logo}>
                <Image src={Logo2} width={262} height={153} alt="logo-2" />
              </div>
            </div>
            <div className={style.wrapper2}>
              <Question
                selectedOption={selectedOption}
                setSelectedOption={setSelectedOption}
                roundIndex={roundIndex}
                questionTab={questionTab}
                question={question}
                options={options}
              />
              <div className={style.progress}>
                <ul>
                  <li className={questionTab >= 1 ? style.active : ""}>
                    <div  className={`${style.round} ${
                        questionTab >= 1 ? style.active : ""
                      } `}>
                      {questionTab >= 1 ? <CheckmarkWhite /> : null}
                    </div>
                    <div
                      className={`${style.line} ${
                        questionTab >= 2 ? style.active : ""
                      } `}
                    />
                  </li>
                  <li className={questionTab >= 2 ? style.active : ""}>
                    <div className={`${style.round} ${
                        questionTab >= 2 ? style.active : ""
                      } `}>
                      {questionTab >= 2 ? <CheckmarkWhite /> : null}
                    </div>
                    <div
                      className={`${style.line} ${
                        questionTab >= 3 ? style.active : ""
                      } `}
                    />
                  </li>
                  <li className={questionTab === 3 ? style.active : ""}>
                    <div className={`${style.round} ${
                        questionTab >= 3 ? style.active : ""
                      } `}>
                      {questionTab >= 3 ? <CheckmarkWhite /> : null}
                    </div>
                  </li>
                </ul>
              </div>
              <div className={`submit_btn ${style.submit}`}>
                {canSubmit ? (
                  <button
                    className={`custom-button continue`}
                    onClick={handleSubmit}
                    disabled={selectedOption === ""}
                  >
                    Submit
                    <div className="arrow">
                      <RightArrow />
                    </div>
                  </button>
                ) : (
                  <button
                    className={`custom-button continue`}
                    onClick={handleContinue}
                    disabled={selectedOption === ""}
                  >
                    Continue
                    <div className="arrow">
                      <RightArrow />
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
