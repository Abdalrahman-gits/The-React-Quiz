import { useQuiz } from "../contexts/QuizContext";

function Progress() {
  const { questionsNum, questionIndex, points, totalPoints, answer } =
    useQuiz();

  return (
    <header className="progress">
      <progress
        max={questionsNum}
        value={questionIndex + Number(answer !== null)}></progress>
      <p>
        Question {questionIndex + 1} / {questionsNum}
      </p>
      <p>
        {points} / {totalPoints}
      </p>
    </header>
  );
}

export default Progress;
