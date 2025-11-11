import { useState } from "react";

function App() {
  const name = "Shivang";
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [txt, setText] = useState("");

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div>
      <h1>Hello, {name} 👋</h1>
      {isVisible && <p>Welcome to my first React app!</p>}
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>
      <button onClick={() => setIsVisible(!isVisible)}>{isVisible ? "Hide" : "Show"}</button>

      <br />
      <br />
      <input type="text" value={txt} onChange={handleTextChange} ></input>
      <h3>Your Text: {txt || "..."} </h3>
    </div>
  );
}

export default App;
