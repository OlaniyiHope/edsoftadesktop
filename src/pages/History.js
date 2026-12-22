
// import { useState } from "react";

// import {
//     FaBell,
//     FaCog,
//     FaHome,
//     FaNewspaper,
//     FaStickyNote
// } from "react-icons/fa";
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";
// import useAuth from "../hooks/useAuth";
// import AddUser from "./AddUser";
// import "./admin.css";
// import { useSidebar } from "./SidebarProvider";
// import SideNav from "./SideNav";
// import { useNavigate } from "react-router-dom";
// const History = () => {
//   const { user } = useAuth(); // Access the authenticated user
//   const [points, setPoints] = useState([]);
//   const { isSidebarOpen } = useSidebar(); // use context to get sidebar state
//   const [showModal, setShowModal] = useState(false);
//   const navigate = useNavigate();
//  return (
//   <div className="dashboard">
//     {/* SIDEBAR — 20% */}
//     <SideNav />
// <main className="bodys">
//   <header className="headers">
//     <div>
//       <h1>Result History</h1>
//     </div>
//   </header>

//   {/* FLEX CONTAINER */}
//   <div className="practice-layout">

//     {/* LEFT — 60% */}
// {/* LEFT — 60% */}
// {/* LEFT — 60% */}
// <section className="practice-left">
//   <div className="study-intro">
//     <div className="study-icon">📘</div>

//     <p className="study-text">
//       No exam has been taken yet
//     </p>

//     {/* START PRACTICING BUTTON */}
//     <button
//       className="start-practice-btn"
//       onClick={() => {
//         navigate("/topic")
//         console.log("Start Practicing");
//       }}
//     >
//       Start Practicing
//     </button>
//   </div>
// </section>

//   </div>
// </main>


    
//   </div>
// );

// };

// export default  History;

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SideNav from "./SideNav";
import { loadResults } from "../utils/resultsStore";
import "./admin.css";

const History = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const profileId = parseInt(localStorage.getItem("activeProfileId"), 10);

    loadResults(profileId)
      .then(setResults)
      .catch((err) => console.error("Could not load results:", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard">
      <SideNav />

      <main className="bodys">
        <header className="headers">
          <div>
            <h1>Result History</h1>
          </div>
        </header>

        <div className="practice-layout">
          <section className="practice-left">
            {loading && <p className="study-text">Loading...</p>}

            {!loading && results.length === 0 && (
              <div className="study-intro">
                <div className="study-icon">📘</div>
                <p className="study-text">No exam has been taken yet</p>
                <button className="start-practice-btn" onClick={() => navigate("/topic")}>
                  Start Practicing
                </button>
              </div>
            )}

            {results.map((r) => (
              <div key={r.id ?? r.takenAt} className="result-card">
                <div className="result-header">
                  <strong>{new Date(r.takenAt).toLocaleString()}</strong>
                  <span>
                    {r.score}/{r.total} ({r.percent}%)
                  </span>
                </div>

                <div className="result-subjects">
                  {r.subjects.map((s) => (
                    <span key={s.subject} className="subject-chip">
                      {s.subject}: {s.correct}/{s.total}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
};

export default History;