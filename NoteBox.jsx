import { useState, useEffect } from "react";

function NoteBox() {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("Saved ✓");

  useEffect(() => {
    if (note === "") {
      setStatus("Saved ✓");
      return;
    }

    setStatus("Typing...");

    const timer = setTimeout(() => {
      setStatus("Saved ✓");
    }, 1000);

    return () => clearTimeout(timer);
  }, [note]);

  return (
    <div>
      <h1>Auto-save Note</h1>

      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Write your note..."
      />

      <p>Characters: {note.length}</p>
      <p>{status}</p>
    </div>
  );
}

export default NoteBox;