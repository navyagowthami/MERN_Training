import { useState } from "react";
function Add() {
  const [num1, setnum1] = useState();
  const [num2, setnum2] = useState();
  const [result, setResult] = useState(0);

  function handleSubmit() {
    setResult(num1 + num2);
    setnum1(0);
    setnum2(0);
  }

  return (
    <>
      <div className="flex w-full h-screen justify-center items-center">
        <div className="p-10 flex flex-col gap-5 rounded-3xl shadow-2xl">
          <h1 className="text-5xl font-bold">Calculator</h1>
          <input
            type="number"
            placeholder="Number 1"
            onChange={(e) => setnum1(Number(e.target.value))}
            value={num1}
            className="font-mono rounded-md px-4 py-2 bg-gray-200"
          />
          <input
            type="number"
            placeholder="Number 2"
            onChange={(e) => setnum2(Number(e.target.value))}
            value={num2}
            className="font-mono rounded-md px-4 py-2 bg-gray-200"
          />
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded-md w-full bg-blue-400 text-white text-center"
          >
            Submit
          </button>
          <h1 className="text-center">Sum is {result}</h1>
        </div>
      </div>
    </>
  );
}

export default Add;
