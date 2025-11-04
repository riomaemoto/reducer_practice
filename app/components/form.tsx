import React, { useReducer, useState } from "react";

// stateの型
type FormState = {
  name: string;
  email: string;
};

// actionの型
type FormAction =
  | { type: "setName"; payload: string }
  | { type: "setEmail"; payload: string }
  | { type: "reset" };

const initialState: FormState = {
  name: "",
  email: "",
};

// reducer関数
function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "setName":
      return { ...state, name: action.payload };
    case "setEmail":
      return { ...state, email: action.payload };
    case "reset":
      return initialState;
    default:
      return state;
  }
}

export default function FormExample({
  onPost,
}: {
  onPost: (name: string, email: string) => void;
}) {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [finalValue, setFinalValue] = useState({ name: "", email: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setFinalValue({ name: state.name, email: state.email });
    dispatch({ type: "reset" });
    onPost(state.name, state.email);
  };

  return (
    <div style={{ padding: 20 }}>
      <form onSubmit={handleSubmit}>
        <h2>フォーム練習</h2>
        <label>
          名前:{" "}
          <input
            type="text"
            value={state.name}
            onChange={(e) =>
              dispatch({ type: "setName", payload: e.target.value })
            }
          />
        </label>
        <br />
        <label>
          メール:{" "}
          <input
            type="email"
            value={state.email}
            onChange={(e) =>
              dispatch({ type: "setEmail", payload: e.target.value })
            }
          />
        </label>
        <br />
        <button type="submit" className="p-1 border mb-2">
          送信
        </button>
        <br />
        <button
          type="button"
          className="p-1 border border mb-4"
          onClick={() => {
            dispatch({ type: "reset" });
            setFinalValue({ name: "", email: "" });
          }}
        >
          リセット
        </button>

        <h3>入力内容の確認</h3>
        <p>名前: {finalValue.name}</p>
        <p>メール: {finalValue.email}</p>
      </form>
    </div>
  );
}
