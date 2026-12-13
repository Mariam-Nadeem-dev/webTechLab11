import { useState, useEffect } from "react";

function NoteBox() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (text === "") {
      setStatus("");
      return;
    }

    setStatus("Typing...");

    const id = setTimeout(() => {
      setStatus("Saved ✓");
    }, 1000);

    return () => clearTimeout(id);
  }, [text]);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Auto-save Note</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your note here..."
        rows="5"
        cols="40"
      />

      <p>{text.length} characters</p>
      <p>{status}</p>
    </div>
  );
}

export default NoteBox;