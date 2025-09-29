import { useQuiz } from "../contexts/QuizContext";

function FinishScreen() {
  const { points, totalPoints, highscore, dispatch } = useQuiz();

  const userPrecentage = Math.round((points / totalPoints) * 100);

  return (
    <div>
      <p className="result">
        😊 you scored {points} out of {totalPoints} ({userPrecentage}%)
      </p>
      <p className="highscore">Highscore: {highscore} points</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restartQuiz" })}>
        Restart Quiz
      </button>
    </div>
  );
}

export default FinishScreen;
