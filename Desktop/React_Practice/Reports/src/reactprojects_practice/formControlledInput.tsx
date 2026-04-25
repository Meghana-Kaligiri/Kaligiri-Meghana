import { useState } from "react"; 

const ControlledInput = () => {
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Type something new ==:</h2>

      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Start typing..."
        style={{ padding: "8px", width: "250px" }}
      />

      <p>You typed: {text}</p>
    </div>
  );
};

export default ControlledInput;