import { createContext, useContext, useEffect, useReducer } from "react";

const QuizContext = createContext();

const SECS_PER_QUESTION = 30;

const initialValue = {
  questions: [],
  questionIndex: 0,

  // This state includes [loading,ready,error,....]
  status: "loading",
  answer: null,
  points: 0,
  highscore: Number(localStorage.getItem("highscore")) || 0,
  secondsRemaining: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "dataRecieved":
      return { ...state, questions: action.payload, status: "ready" };

    case "dataFailed":
      return { ...state, status: "error" };

    case "startQuiz":
      return {
        ...state,
        status: "active",
        secondsRemaining: state.questions.length * SECS_PER_QUESTION,
      };

    case "newAnswer":
      const question = state.questions[state.questionIndex];

      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };

    case "next":
      return { ...state, answer: null, questionIndex: state.questionIndex + 1 };

    case "finishQuiz":
      const maxscore = Math.max(state.highscore, state.points);
      localStorage.setItem("highscore", maxscore);

      return { ...state, status: "finished", highscore: maxscore };

    case "restartQuiz":
      return {
        ...initialValue,
        highscore: state.highscore,
        questions: state.questions,
        status: "ready",
      };

    case "tick":
      const currTime = state.secondsRemaining - 1;
      const isTimeUp = currTime === 0;

      if (isTimeUp)
        localStorage.setItem(
          "highscore",
          Math.max(state.highscore, state.points)
        );

      return {
        ...state,
        secondsRemaining: currTime,
        status: isTimeUp ? "finished" : state.status,
        highscore: isTimeUp
          ? Math.max(state.highscore, state.points)
          : state.highscore,
      };

    default:
      throw new Error("unknown case");
  }
}

function QuizProvider({ children }) {
  const [
    {
      status,
      questions,
      questionIndex,
      answer,
      points,
      highscore,
      secondsRemaining,
    },
    dispatch,
  ] = useReducer(reducer, initialValue);

  const questionsNum = questions.length;
  const totalPoints = questions.reduce(
    (sum, question) => sum + question.points,
    0
  );

  useEffect(function () {
    fetch("http://localhost:8000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataRecieved", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, []);

  return (
    <QuizContext.Provider
      value={{
        status,
        answer,
        points,
        highscore,
        secondsRemaining,
        questionsNum,
        totalPoints,
        questionIndex,
        currentQuestion: questions[questionIndex],
        dispatch,
      }}>
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error("Error using quiz context outside provider");

  return context;
}

export { QuizProvider, useQuiz };
