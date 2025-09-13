import { useState } from "react";

function Pyramid({ id, code, title, generate, setSelectedCode }) {
  const [star, setStar] = useState(""); // modal code
  const [size, setSize] = useState(5); // modal code

  const handleStarChange = (e) => {
    setStar(e.target.value);
  };

  const getPatternChar = () => {
    return star === "" ? "*" : star;
  };

  return (
    <div className=" border rounded-xl p-3 bg-white shadow  hover:shadow-md transition">
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <div className="">
        <label className="text-sm">
          Change character
          <input
            type="text"
            className="m-1 w-fit border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={star}
            onChange={handleStarChange}
            placeholder="e.g. *"
          />
        </label>
        <input
          type="number"
          min={5}
          max={10}
          className="text-xs text-center m-1 w-7 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={size}
          onChange={(e) => setSize(e.target.value)}
        />
      </div>

      {
        <div
          key={id}
          className="w-full max-w-md mx-auto border rounded-xl p-2 bg-white shadow hover:shadow-md transition"
        >
          <pre className="pl-4 bg-gray-100 p-2 text-lg whitespace-pre-wrap overflow-hidden rounded-xl">
            {generate(size, getPatternChar())}
          </pre>
          <button
            className="text-sm text-gray-500 mt-2 cursor-pointer focus:text-gray-700 hover:text-gray-600 text-center"
            onClick={() => setSelectedCode(code(size, star))}
          >
            Click here to view code
          </button>
        </div>
      }
    </div>
  );
}

export default Pyramid;
