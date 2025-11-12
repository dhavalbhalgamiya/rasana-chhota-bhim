import { createSlice } from "@reduxjs/toolkit";
import fetcher from "lib/fetchJson";
import { hideLoader, setSelectedLanguage, showLoader } from "./appSlice";

const initialState = {
  questions: {
    loading: false,
    response: {},
    error: "",
  },
  ansOfQuiz: [],
  roundResult: {
    loading: false,
    response: {},
    error: "",
  },
  lastClearedRound: "",
};

export const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    getQuizQuestionBegin: (state) => {
      state.questions.loading = true;
    },
    getQuizQuestionSuccess: (state, action) => {
      state.questions.response = action.payload;
      state.questions.loading = false;
    },
    getQuizQuestionFailure: (state, action) => {
      state.questions.error = action.payload;
      state.questions.loading = false;
    },
    setAnsOfQuiz: (state, action) => {
      state.ansOfQuiz = [...state.ansOfQuiz, action.payload];
    },
    calculateResultBegin: (state) => {
      state.roundResult.loading = true;
    },
    calculateResultSuccess: (state, action) => {
      state.roundResult.response = action.payload;
      state.roundResult.loading = false;
    },
    calculateResultFailure: (state, action) => {
      state.roundResult.error = action.payload;
      state.roundResult.loading = false;
    },
    setLastClearedRound: (state, action) => {
      state.lastClearedRound = action.payload;
    },
  },
});

export default quizSlice.reducer;

export const { setAnsOfQuiz } = quizSlice.actions;

export function getQuizQuestion(reqBody, token, successCB, failureCB) {
  const {
    getQuizQuestionBegin,
    getQuizQuestionFailure,
    getQuizQuestionSuccess,
  } = quizSlice.actions;

  return (dispatch) => {
    dispatch(showLoader());
    dispatch(getQuizQuestionBegin());
    fetcher("question/list", "POST", reqBody, token)
      .then((response) => {
        dispatch(getQuizQuestionSuccess(response.data[0].question_data));
        dispatch(setSelectedLanguage(response.data[0].selected_language));
        dispatch(hideLoader());
      })
      .catch((err) => {
        dispatch(getQuizQuestionFailure(err?.response));
        dispatch(hideLoader());
      });
  };
}

export function calculateResults(reqBody, token, successCB, failureCB) {
  const {
    calculateResultBegin,
    calculateResultFailure,
    calculateResultSuccess,
    setLastClearedRound,
  } = quizSlice.actions;

  return (dispatch) => {
    dispatch(showLoader());
    dispatch(calculateResultBegin());
    fetcher("result/calculate", "POST", reqBody, token)
      .then((response) => {
        console.log(response.data[0]);
        dispatch(calculateResultSuccess(response.data[0]));
        dispatch(hideLoader());
        setLastClearedRound(reqBody.round_id);
        successCB(response.data[0].result);
      })
      .catch((err) => {
        // failureCB(err?.response?.data?.message);
        dispatch(calculateResultFailure(err?.response));
        dispatch(hideLoader());
      });
  };
}
