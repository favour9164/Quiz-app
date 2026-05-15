import React, { useState } from "react";
import Navbar3 from "../component/navbar3";

function Createnewquiz() {
  const [questions, setQuestions] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showbiginput, setshowbiginput] = useState(false);

  // Add empty question
  const addQuestion = () => {
    setQuestions(prev => [...prev, ""]);
    setEditingIndex(questions.length); 
    setshowbiginput(true);
  };

  // Update a specific question
  const updateQuestion = (index, value) => {
    const updated = [...questions];
    updated[index] = value;
    setQuestions(updated);
  };

  const removeQuestion = (index) => {
    setQuestions(prev => prev.filter((_, i) => i !== index));
    setshowbiginput(false);
    setEditingIndex(null);
  };

  return (
    <div className="bg-[#FCE4EC] min-h-screen">
      <Navbar3 />

      {/* MAIN FLEX LAYOUT */}
      <div className="flex gap-20 px-6 py-8">

        {/* LEFT SIDE CARD */}
        <div>
          <div className="w-90 bg-white p-5 rounded-2xl shadow-lg">
            <h2 className="font-semibold text-lg mb-4">Quiz Information</h2>

            <div className="mb-4">
              <label className="font-medium">Quiz Title</label>
              <input
                type="text"
                placeholder="Enter quiz title"
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div>
              <label className="font-medium">Description</label>
              <input
                type="text"
                placeholder="Enter quiz description"
                className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="flex justify-between mt-6">
              <h2>Questions: {questions.length}</h2>
              <button className="px-2 py-1 bg-[#f5ebef] rounded-lg">
                {questions.length} total
              </button>
            </div>
          </div>
        </div>

        {/* CENTER SECTION */}
        <div className="flex-1">

          {/* IF EDITING A QUESTION */}
          {showbiginput && editingIndex !== null ? (
            <div className="w-full bg-white p-6 rounded-xl shadow-lg">
              <h2 className="font-semibold text-lg mb-4">Edit Question</h2>

              <label className="font-medium">Question Text</label>
              <input
                type="text"
                placeholder="Enter your question"
                className="w-full p-2 border border-gray-300 rounded-lg mt-1 mb-4"
                value={questions[editingIndex]}
                onChange={(e) => updateQuestion(editingIndex, e.target.value)}
              />

              <h3 className="font-semibold mb-2">Answer Options</h3>

              {/* Option inputs (not yet saving data) */}
              {[1, 2, 3, 4].map((num) => (
                <div key={num} className="flex items-center gap-3 mb-2">
                  <input type="radio" name="correct" />
                  <span className="text-[#dd84a2]">Correct</span>
                  <input
                    type="text"
                    placeholder={`Option ${num}`}
                    className="flex-1 p-2 border border-gray-300 rounded-lg"
                  />
                </div>
              ))}
            </div>
          ) : (

            // SHOW EMPTY STATE
            <div className="flex flex-col items-center justify-center text-center h-full">
              <img
                src="/plusdg.png"
                alt="plus icon"
                className="w-20 h-20 mb-4 cursor-pointer hover:scale-105 duration-200"
              />
              <h2 className="font-semibold text-xl">Select a question to edit</h2>
              <p className="text-gray-600">
                Choose a question from the list or add a new one to get started.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM QUESTIONS LIST */}
      <div className="w-87 bg-white h-auto m-8 p-5 rounded-2xl shadow-lg">
        <div className="flex justify-between items-center">
          <h2>Questions</h2>

          <button
            onClick={addQuestion}
            className="flex bg-amber-500 px-2 py-2 gap-1.5 rounded-lg shadow-lg"
          >
            <img src="/plusdg.png" className="w-6 h-6" />
            Add Question
          </button>
        </div>

        {/* LIST OF QUESTIONS */}
        {questions.length > 0 ? (
          <div className="mt-4">
            <ol className="space-y-3">
              {questions.map((q, i) => (
                <li key={i} className="flex items-center gap-3">
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg cursor-pointer"
                    value={q}
                    onChange={(e) => updateQuestion(i, e.target.value)}
                    placeholder={ 
                      `Untitled Question ${i + 1}`
                    }
                    onClick={() => {
                      setEditingIndex(i);
                      setshowbiginput(true);
                    }}
                  />

                  <button
                    onClick={() => removeQuestion(i)}
                    className="w-10 h-10 flex items-center justify-center rounded-md hover:bg-red-200"
                  >
                    <img src="/delete.png" className="w-5 h-5" />
                  </button>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <p className="text-center text-xs m-8">
            No questions yet. Click "Add Question" to get started.
          </p>
        )}
      </div>
    </div>
  );
}

export default Createnewquiz;
