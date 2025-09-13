import React, { useState } from "react";
import Pyramids from "./components/pyramids";
import InputSearch from "./components/InputSearch";
import Flips from "./components/Flips";
import "./App.css";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const handleSearch = (query) => {
    console.log("query" + query);
    setSearchTerm(query.toLowerCase()); // or filter immediately
  };
  return (
    <>
      <div className="min-h-screen p-6 bg-gradient-to-b from-orange-200 to-orange-400 ">
        <div className="max-w-7xl mx-auto">
          <h1 className="fade-in-out text-4xl font-bold text-center text-orange-900 mb-8 underline">
            Pattern Generator
          </h1>
          <InputSearch onSearch={handleSearch} />
          <Pyramids searchTerm={searchTerm} />
        </div>
        <Flips />
      </div>
    </>
  );
}

export default App;
