import { useReducer } from "react";

interface State {
  count: number;
}

type Action = { type: "increment" } | { type: "decrement" } | { type: "reset" };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      throw new Error();
  }
};

const HomeWithReducer = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  return (
    <div>
      <button onClick={() => dispatch({ type: "increment" })}>Increment</button>
      <span>{state.count}</span>
      <button onClick={() => dispatch({ type: "decrement" })}>Decrement</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
};

export default HomeWithReducer;

// dataService.ts
// export function fetchData(id: number): Promise<string> {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (id === 1) {
//                 resolve("Data for ID 1");
//             } else {
//                 reject(new Error("Data not found for this ID"));
//             }
// }, 1000); Simulate an asynchronous operation
//     });
// }
