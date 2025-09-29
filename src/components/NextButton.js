import { useQuiz } from "../contexts/QuizContext";

function NextButton() {
  const { questionsNum, questionIndex, dispatch } = useQuiz();

  const lastQuestion = questionsNum === questionIndex + 1;
  return (
    <button
      className="btn btn-ui"
      onClick={() => dispatch({ type: lastQuestion ? "finishQuiz" : "next" })}>
      {lastQuestion ? "Finish" : "Next"}
    </button>
  );
}

export default NextButton;
