import {
  useState,
  useRef,
  useMemo,
  useCallback,
  useContext,
  useReducer,
  createContext
} from "react";



// -----------------------------------
// createContext
// Purpose:
// Global data share karne ke liye
// -----------------------------------
const UserContext = createContext();




// -----------------------------------
// useReducer ke liye reducer function
// -----------------------------------
function reducer(state, action) {

  switch (action.type) {

    case "increment":
      return { count: state.count + 1 };

    case "decrement":
      return { count: state.count - 1 };

    default:
      return state;
  }
}



function Profile() {

  // -----------------------------------
  // useState
  // Purpose:
  // Data store aur update karne ke liye
  // -----------------------------------
 





  // -----------------------------------
  // useRef
  // Purpose:
  // Direct HTML element access karne ke liye
  // Example: input focus
  // -----------------------------------
  const inputRef = useRef();

  const focusInput = () => {

    inputRef.current.focus();

  };





  // -----------------------------------
  // useMemo
  // Purpose:
  // Heavy calculation ko cache karna
  // Taaki baar-baar calculation na ho
  // -----------------------------------
  const number = 5;

  const square = useMemo(() => {

    console.log("Calculation Chal Rahi Hai");

    return number * number;

  }, [number]);






  // -----------------------------------
  // useCallback
  // Purpose:
  // Function ko memory me store karna
  // Taaki function baar-baar create na ho
  // -----------------------------------
  const showMessage = useCallback(() => {

    alert("Hello Chandra");

  }, []);







  // -----------------------------------
  // useContext
  // Purpose:
  // Global data access karna bina props pass kiye
  // -----------------------------------
  const user = useContext(UserContext);








  // -----------------------------------
  // useReducer
  // Purpose:
  // Complex state management ke liye
  // Large projects me zyada use hota hai
  // -----------------------------------
  const [state, dispatch] = useReducer(reducer, { count: 0 });







  return (
    <div>

      <h1>React Hooks Example</h1>

      <hr />








      {/* useRef Example */}
      <input ref={inputRef} type="text" placeholder="Enter Name" />

      <button onClick={focusInput}>

        Focus Input

      </button>

      <hr />







      {/* useMemo Example */}
      <h2>Square: {square}</h2>

      <hr />








      {/* useCallback Example */}
      <button onClick={showMessage}>

        Show Message

      </button>

      <hr />









      {/* useContext Example */}
      <h2>User: {user}</h2>

      <hr />










      {/* useReducer Example */}
      <h2>Count: {state.count}</h2>

      <button onClick={() => dispatch({ type: "increment" })}>

        +

      </button>

      <button onClick={() => dispatch({ type: "decrement" })}>

        -

      </button>

    </div>
  );
}






export default Profile;