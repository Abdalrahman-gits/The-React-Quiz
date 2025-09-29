function Progress({ questionsNum, currQuestion, points, totalPoints, answer }) {
  return (
    <header className="progress">
      <progress
        max={questionsNum}
        value={currQuestion + Number(answer !== null)}></progress>
      <p>
        Question {currQuestion + 1} / {questionsNum}
      </p>
      <p>
        {points} / {totalPoints}
      </p>
    </header>
  );
}

export default Progress;
