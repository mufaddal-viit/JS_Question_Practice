import { useState } from "react";
import "../App.css";

function InputSearch({ onSearch }) {
  const [text, setText] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    onSearch(text.trim()); // send search term to parent
  };

  return (
    <div className="flex justify-center m-6 ">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-xl border-4 border-orange-900 rounded-full overflow-hidden bg-white shadow"
      >
        <input
          type="text"
          placeholder="Search pattern..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-grow px-4 py-2 text-orange-900 font-bold placeholder-gray-400 placeholder-fade focus:outline-none text-sm"
        />
        <button
          type="submit"
          className="text-lg px-5 bg-orange-900 text-white  font-medium hover:bg-orange-800 transition tracking-widest"
        >
          Search
        </button>
      </form>
    </div>
  );
}

export default InputSearch;
