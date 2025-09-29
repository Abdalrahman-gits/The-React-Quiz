function NextButton({ dispatch, currQuestion, questionsNum }) {
  const lastQuestion = questionsNum === currQuestion + 1;
  return (
    <button
      className="btn btn-ui"
      onClick={() => dispatch({ type: lastQuestion ? "finishQuiz" : "next" })}>
      {lastQuestion ? "Finish" : "Next"}
    </button>
  );
}

export default NextButton;
