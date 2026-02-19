import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SavedQuestions = () => {
  const [savedQuestions, setSavedQuestions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("savedQuestions");
    if (stored) {
      setSavedQuestions(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="dashboard">
      <main className="bodys" style={{ padding: "30px" }}>
        <button onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>
          ← Back
        </button>
        <h2>Saved Questions</h2>

        {savedQuestions.length === 0 ? (
          <p>No saved questions yet. Save questions during practice!</p>
        ) : (
          savedQuestions.map((q, i) => (
            <div key={i} className="saved-item" style={{ marginBottom: "20px", padding: "15px", background: "#f4f4f4", borderRadius: "8px" }}>
              <strong>{q.subject} — Q{q.index + 1}</strong>
              <div dangerouslySetInnerHTML={{ __html: q.Question || q.question || "" }} />
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default SavedQuestions;