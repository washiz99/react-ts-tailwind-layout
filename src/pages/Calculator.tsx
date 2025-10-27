import { useState } from "react";

export default function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(0);

  const handleAddition = () => {
    const number1 = parseFloat(num1) || 0;
    const number2 = parseFloat(num2) || 0;

    setResult(number1 + number2);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold">四則演算</h2>

      <input
        className="p-1 border rounded-lg shadow-md"
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />
      <span className="text-3xl font-light text-gray-700">+</span>
      <input
        className="p-1 border rounded-lg shadow-md"
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <button className="text-3xl font-light text-gray-700" onClick={handleAddition}>
        =
      </button>
      <h3>計算結果: {result}</h3>
    </div>
  );
}
