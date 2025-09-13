import { useState } from "react";

function Modal({ selectedCode, setSelectedCode }) {
  const [copied, setCopied] = useState(false);
  const handlecopy = () => {
    navigator.clipboard.writeText(selectedCode);

    setCopied(true);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-xs">
      <div className="bg-white p-6 rounded-xl shadow-lg w-[90%] max-w-lg">
        <h4 className=" ml-3 text-lg font-bold mb-4">Code</h4>
        <pre className="relative bg-gray-200 p-4 rounded text-sm whitespace-pre-wrap max-h-96 overflow-auto">
          <button
            className="text-xs absolute  px-1.5 py-0.5 rounded-full right-0.5 top-0.5 cursor-pointer hover:bg-gray-300 "
            onClick={() => handlecopy()}
          >
            {copied ? "✅ Copied!" : "📋 Copy Code"}
          </button>
          {selectedCode}
        </pre>
        <button
          className="mt-4 px-4 py-2 bg-orange-400 text-white rounded hover:bg-orange-500"
          onClick={() => setSelectedCode(null)}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;
