function Option({ option, answer, index, correctOption, dispatch }) {
  const hasAnswered = answer !== null;

  return (
    <button
      className={`btn btn-option ${answer === index ? "answer" : ""} ${
        hasAnswered && (index === correctOption ? "correct" : "wrong")
      }`}
      onClick={() => dispatch({ type: "newAnswer", payload: index })}
      disabled={hasAnswered}>
      {option}
    </button>
  );
}

export default Option;
