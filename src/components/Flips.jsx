import FlipCard from "./FlipCard";
import "../App.css";
import data from "./coding_exercises.json";

const QuestionCard = ({ QPart }) => {
  //   console.log(typeof QPart.code);
  return (
    <div className="w-full h-full shadow rounded-xl border p-2 overflow-hidden flex flex-col">
      <h2 className="text-lg font-semibold mb-3">Q. {QPart.question}</h2>

      <pre className="flex-grow text-black bg-gray-100 p-2 pb-3 rounded text-xs overflow-auto">
        <code>{QPart.code}</code>
      </pre>
    </div>
  );
};
const AnswerCard = ({ APart }) => {
  const correctAns = APart.options[parseInt(APart.answer) - 1]; // 1-based index adjustment

  return (
    <section className="m-1 w-full max-w-xl shadow-lg rounded-xl bg-white border  p-3 ">
      <div className="text-left space-y-2 overflow-auto max-h-64 text-black">
        <h3 className="text-sm font-semibold text-green-600">
          Correct Answer:
        </h3>
        <p className="text-sm font-bold bg-green-100 border border-green-300 rounded-md p-2">
          {correctAns}
        </p>

        <h4 className="text-sm font-medium text-gray-700">Explanation:</h4>
        <p className="text-sm text-gray-800 leading-relaxed bg-orange-50 border border-orange-200 rounded-md p-1.5">
          {APart.explanation}
        </p>
      </div>
    </section>
  );
};

function Flips() {
  return (
    <>
      <h2 className="fade-in-out text-center text-orange-900 font-extrabold text-4xl underline">
        Coding Questions
      </h2>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((item) => (
          <div
            className="flex items-center justify-center  p-1"
            // key={item.length}
          >
            <FlipCard
              // key={item.length}
              front={<QuestionCard QPart={item} />}
              back={<AnswerCard APart={item} />}
            />
          </div>
        ))}
        {/* <div className="flex items-center justify-center  p-1">
          <FlipCard
            front={<QuestionCard QPart={data[1]} />}
            back={<AnswerCard APart={data[1]} />}
          />
        </div> */}
      </div>
    </>
  );
}

export default Flips;
