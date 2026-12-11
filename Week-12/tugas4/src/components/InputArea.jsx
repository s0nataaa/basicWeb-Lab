import { useState } from "react";

export default function InputArea(props) {
  const [inputText, setInputText] = useState("");

  function handleChange(event) {
    setInputText(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (inputText.trim() === "") return; 
    props.onAdd(inputText);
    setInputText("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        onChange={handleChange}
        type="text"
        value={inputText}
        placeholder="Tambah item..."
      />
      <button type="submit">
        <span>Add</span>
      </button>
    </form>
  );
}