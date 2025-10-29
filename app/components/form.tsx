import { useReducer } from "react";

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

export default function FormExample() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  return (
    <div style={{ padding: 20 }}>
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
      <button onClick={() => dispatch({ type: "reset" })}>リセット</button>

      <h3>入力内容の確認</h3>
      <p>名前: {state.name}</p>
      <p>メール: {state.email}</p>
    </div>
  );
}
