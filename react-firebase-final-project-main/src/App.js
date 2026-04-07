import { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import "./App.css";
function App() {
  const [note, setNote] = useState("");
  const saveNote = async () => {
    await addDoc(collection(db, "notes"), {
      text: note,
    });
    alert("Saved to backend!");
  };
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div className="container">
        <h1>📝 Notes App</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Write something..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button onClick={saveNote}>Add</button>
        </div>

        <div className="notes">{/* future notes will appear here */}</div>
      </div>
    </div>
  );
}
export default App;
