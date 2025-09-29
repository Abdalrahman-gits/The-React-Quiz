import { useQuiz } from "../contexts/QuizContext";
import Option from "./Option";

function Options() {
  const { currentQuestion } = useQuiz();
  const { options, correctOption } = currentQuestion;

  return (
    <div className="options">
      {options.map((option, index) => (
        <Option
          key={option}
          option={option}
          index={index}
          correctOption={correctOption}
        />
      ))}
    </div>
  );
}

export default Options;
