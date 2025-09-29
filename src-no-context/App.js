import { useEffect, useReducer } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import Loader from "./components/Loader";
import Error from "./components/Error";
import StartScreen from "./components/StartScreen";
import Question from "./components/Question";
import Progress from "./components/Progress";
import Footer from "./components/Footer";
import FinishScreen from "./components/FinishScreen";

const initialValue = {
  questions: [],
  currQuestion: 0,

  // This state includes [loading,ready,error,....]
  status: "loading",
  answer: null,
  points: 0,
  highscore: Number(localStorage.getItem("highscore")) || 0,
  secondsRemaining: null,
};

const SECS_PER_QUESTION = 30;

function reduceFun(state, action) {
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
      const question = state.questions[state.currQuestion];

      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    case "next":
      return { ...state, answer: null, currQuestion: state.currQuestion + 1 };
    case "finishQuiz":
      const maxscore = Math.max(state.highscore, state.points);
      localStorage.setItem("highscore", maxscore);

      return { ...state, status: "finished", highscore: maxscore };
    case "restartQuiz":
      return {
        ...initialValue,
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

export default function App() {
  const [
    {
      status,
      questions,
      currQuestion,
      answer,
      points,
      highscore,
      secondsRemaining,
    },
    dispatch,
  ] = useReducer(reduceFun, initialValue);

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
    <div className="app">
      <Header />
      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartScreen questionsNum={questionsNum} dispatch={dispatch} />
        )}
        {status === "active" && (
          <>
            <Progress
              questionsNum={questionsNum}
              currQuestion={currQuestion}
              points={points}
              totalPoints={totalPoints}
              answer={answer}
            />
            <Question
              question={questions[currQuestion]}
              answer={answer}
              dispatch={dispatch}
            />
            <Footer
              dispatch={dispatch}
              isAnswered={answer !== null}
              currQuestion={currQuestion}
              questionsNum={questionsNum}
              secondsRemaining={secondsRemaining}
            />
          </>
        )}
        {status === "finished" && (
          <FinishScreen
            points={points}
            totalPoints={totalPoints}
            dispatch={dispatch}
            highscore={highscore}
          />
        )}
      </Main>
    </div>
  );
}
