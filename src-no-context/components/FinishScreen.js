function FinishScreen({ points, totalPoints, dispatch, highscore }) {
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
