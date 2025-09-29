import { useQuiz } from "../contexts/QuizContext";
import NextButton from "./NextButton";
import Timer from "./Timer";

function Footer() {
  const { answere } = useQuiz();

  const isAnswered = answere !== null;

  return (
    <footer>
      <Timer />
      {isAnswered && <NextButton />}
    </footer>
  );
}

export default Footer;
