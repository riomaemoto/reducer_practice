"use client";

import { useReducer } from "react";
import FormExample from "./components/form";

export default function Home() {
  const reducer = (value: { firstValue: number }, action: { type: string }) => {
    switch (action.type) {
      case "increment":
        return { firstValue: value.firstValue + 1 };
      case "decrement":
        return { firstValue: value.firstValue - 1 };
      case "reset":
        return { firstValue: 0 };
      default:
        return value;
    }
  };

  const [value, setter] = useReducer(reducer, { firstValue: 0 });
  return (
    <div>
      <p>カウント: {value.firstValue}</p>
      <button onClick={() => setter({ type: "increment" })}>+1する</button>
      <br />
      <button onClick={() => setter({ type: "decrement" })}>-1する</button>
      <br />
      <button onClick={() => setter({ type: "reset" })}>リセット</button>
      <br />
      <br />
      <FormExample />
    </div>
  );
}
