import NextButton from "./NextButton";
import Timer from "./Timer";

function Footer({
  dispatch,
  isAnswered,
  currQuestion,
  questionsNum,
  secondsRemaining,
}) {
  return (
    <footer>
      <Timer secondsRemaining={secondsRemaining} dispatch={dispatch} />
      {isAnswered && (
        <NextButton
          dispatch={dispatch}
          currQuestion={currQuestion}
          questionsNum={questionsNum}
        />
      )}
    </footer>
  );
}

export default Footer;
