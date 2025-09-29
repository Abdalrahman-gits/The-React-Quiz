import Option from "./Option";

function Options({ question, answer, dispatch }) {
  const { options, correctOption } = question;

  return (
    <div className="options">
      {options.map((option, index) => (
        <Option
          key={option}
          option={option}
          answer={answer}
          index={index}
          dispatch={dispatch}
          correctOption={correctOption}
        />
      ))}
    </div>
  );
}

export default Options;
