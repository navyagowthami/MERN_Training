import { useState } from "react";
function Counter() {
  const [count, incCount] = useState(0);
  function setCount() {
    incCount(count + 1);
  }
  return (
    <>
      <div className="flex flex-col h-screen justify-center items-center">
        <button
          onClick={setCount}
          className="bg-blue-300  px-5 py-2 rounded-2xl"
        >
          Increment count
        </button>
        <h1 className="text-2xl">Count is {count}</h1>
      </div>
    </>
  );
}
export default Counter;
