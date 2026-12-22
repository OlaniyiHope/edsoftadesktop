// import { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { FaSync, FaChevronDown, FaChevronUp, FaThumbsUp, FaClock, FaBook, FaFlask } from "react-icons/fa";
// import { AuthContext } from "../contexts/AuthContext";
// import SideNav from "./SideNav";
// import "./learning.css";

// const Learning = () => {
//   const { user } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const [showPerformance, setShowPerformance] = useState(false);
//   const [showMore, setShowMore] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [recommendationCount] = useState(3);

//   const recommendations = [
//     {
//       icon: "📘",
//       title: "Boost your Mathematics score",
//       subtitle: "View study materials to help your Surds and Vector Algebra",
//       action: "Open study material",
//       route: "/study-material",
//     },
//     {
//       icon: "🧪",
//       title: "Improve your Chemistry fundamentals",
//       subtitle: "Practice periodic table and chemical bonding questions",
//       action: "Open study material",
//       route: "/study-material",
//     },
//     {
//       icon: "📗",
//       title: "Strengthen English comprehension",
//       subtitle: "Review reading passages and grammar rules",
//       action: "Open study material",
//       route: "/study-material",
//     },
//   ];

//   const visibleRecommendations = showMore ? recommendations : recommendations.slice(0, 1);

//   const subjectPerformance = [
//     { name: "English Language", score: 72, color: "#0366D6" },
//     { name: "Mathematics", score: 58, color: "#0366D6" },
//     { name: "Chemistry", score: 45, color: "#0366D6" },
//     { name: "Biology", score: 35, color: "#0366D6" },
//   ];

//   const handleRefresh = () => {
//     setRefreshing(true);
//     setTimeout(() => setRefreshing(false), 1500);
//   };

//   return (
//     <div className="dashboard">
//       <SideNav />

//       <main className="bodys learning-page">
//         <div className="learning-header">
//           <button className="back-btn" onClick={() => navigate(-1)}>← </button>
//           <h2 className="learning-title">Learning Recommendations</h2>
//           <button
//             className={`refresh-btn ${refreshing ? "spinning" : ""}`}
//             onClick={handleRefresh}
//           >
//             <FaSync /> Refresh
//           </button>
//         </div>

//         <p className="rec-intro">
//           You have <strong>{recommendationCount} new recommendations</strong> based on your test performances so far
//         </p>

//         {/* Show Performance Report Toggle */}
//         <div
//           className="toggle-section"
//           onClick={() => setShowPerformance(!showPerformance)}
//         >
//           <span>Show performance report</span>
//           {showPerformance ? <FaChevronUp /> : <FaChevronDown />}
//         </div>

//         {showPerformance && (
//           <div className="performance-report">
//             <div className="perf-row">
//               <span>📋 Total test token</span>
//               <span>23</span>
//             </div>
//             <div className="perf-row">
//               <span>🕐 Tests completed on time</span>
//               <span>10/20</span>
//             </div>
//             <div className="perf-subjects">
//               <p style={{ marginBottom: "10px", fontWeight: 500 }}>Subjects performance</p>
//               {subjectPerformance.map((s) => (
//                 <div key={s.name} className="perf-subject-row">
//                   <span className="subject-tag">{s.name}</span>
//                   <div className="bar-wrap">
//                     <div
//                       className="bar-fill"
//                       style={{ width: `${s.score}%`, backgroundColor: s.color }}
//                     />
//                   </div>
//                 </div>
//               ))}
//               <div className="bar-legend">
//                 <span>Poor</span>
//                 <span>Average</span>
//                 <span>Good</span>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Recommendations */}
//         <h3 className="section-heading">Your recommendations</h3>

//         {visibleRecommendations.map((rec, i) => (
//           <div key={i} className="rec-card">
//             <div className="rec-icon">{rec.icon}</div>
//             <div className="rec-body">
//               <p className="rec-title">{rec.title}</p>
//               <p className="rec-sub">{rec.subtitle}</p>
//               <button
//                 className="rec-action-btn"
//                 onClick={() => navigate(rec.route)}
//               >
//                 {rec.action}
//               </button>
//             </div>
//           </div>
//         ))}

//         <div
//           className="toggle-section"
//           onClick={() => setShowMore(!showMore)}
//           style={{ marginTop: "10px" }}
//         >
//           <span>Show {showMore ? "less" : "more"} recommendations</span>
//           {showMore ? <FaChevronUp /> : <FaChevronDown />}
//         </div>

//         {/* Suggested UTME Combinations */}
//         <h3 className="section-heading" style={{ marginTop: "30px" }}>
//           Suggested UTME combinations
//         </h3>

//         <div className="utme-grid">
//           <div className="utme-card" onClick={() => navigate("/practice-exam")}>
//             <div className="utme-type">
//               <FaBook className="utme-icon blue" /> Practice Exam
//             </div>
//             <p className="utme-name">Computer Sciences</p>
//             <p className="utme-meta">4 subjects 12 topics</p>
//             <p className="utme-time">
//               <FaClock /> 23m
//             </p>
//           </div>

//           <div className="utme-card" onClick={() => navigate("/study-material")}>
//             <div className="utme-type">
//               <FaFlask className="utme-icon orange" /> Study Material
//             </div>
//             <p className="utme-name">Petrochemical Engineering</p>
//             <p className="utme-meta">Surds & Vector Algebra</p>
//             <div className="utme-like">
//               <FaThumbsUp />
//             </div>
//           </div>
//         </div>

//         {/* Performance Report Section */}
//         <h3 className="section-heading" style={{ marginTop: "30px" }}>
//           Performance report
//         </h3>

//         <div className="full-performance">
//           <div className="perf-row">
//             <span>📋 Total test token</span>
//             <span>23</span>
//           </div>
//           <div className="perf-row">
//             <span>🕐 Tests completed on time</span>
//             <span>10/20</span>
//           </div>
//           <div className="perf-subjects" style={{ marginTop: "16px" }}>
//             <p style={{ marginBottom: "10px", fontWeight: 500 }}>Subjects performance</p>
//             {subjectPerformance.map((s) => (
//               <div key={s.name} className="perf-subject-row">
//                 <span className="subject-tag">{s.name}</span>
//                 <div className="bar-wrap">
//                   <div
//                     className="bar-fill"
//                     style={{ width: `${s.score}%`, backgroundColor: s.color }}
//                   />
//                 </div>
//               </div>
//             ))}
//             <div className="bar-legend">
//               <span>Poor</span>
//               <span>Average</span>
//               <span>Good</span>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Learning;
import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaSync,
  FaChevronDown,
  FaChevronUp,
  FaThumbsUp,
  FaClock,
  FaBook,
  FaFlask,
} from "react-icons/fa";
import SideNav from "./SideNav";
import { loadResults } from "../utils/resultsStore";
import { getRecommendations, getSubjectAverages } from "../utils/performance";
import "./learning.css";

const ICONS = { weak: "📘", average: "📗", strong: "⭐" };

const SUBTITLES = {
  weak: "Review the topics you missed and practice more questions",
  average: "You're close. A few more practice sets should push this higher",
  strong: "Keep up the good work",
};

const BAR_COLORS = { weak: "#d93025", average: "#f9a825", strong: "#0366D6" };

const Learning = () => {
  const navigate = useNavigate();

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPerformance, setShowPerformance] = useState(false);
  const [showMore, setShowMore] = useState(false);

  const fetchResults = useCallback(() => {
    setLoading(true);
    return loadResults()
      .then(setResults)
      .catch((err) => console.error("Could not load results:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  const recommendations = getRecommendations(results);
  const subjectPerformance = getSubjectAverages(results).sort(
    (a, b) => b.percent - a.percent
  );
  const needsWork = recommendations.filter((r) => r.level !== "strong");
  const visibleRecommendations = showMore
    ? recommendations
    : recommendations.slice(0, 1);

  const totalTests = results.length;
  const totalQuestions = results.reduce((sum, r) => sum + (r.total || 0), 0);
  const averageScore = totalTests
    ? Math.round(results.reduce((sum, r) => sum + (r.percent || 0), 0) / totalTests)
    : 0;

  const hasResults = results.length > 0;

  const renderPerformance = () => (
    <>
      <div className="perf-row">
        <span>📋 Tests taken</span>
        <span>{totalTests}</span>
      </div>
      <div className="perf-row">
        <span>❓ Questions attempted</span>
        <span>{totalQuestions}</span>
      </div>
      <div className="perf-row">
        <span>📊 Average score</span>
        <span>{averageScore}%</span>
      </div>

      <div className="perf-subjects" style={{ marginTop: "16px" }}>
        <p style={{ marginBottom: "10px", fontWeight: 500 }}>Subjects performance</p>
        {subjectPerformance.map((s) => (
          <div key={s.subject} className="perf-subject-row">
            <span className="subject-tag">{s.subject}</span>
            <div className="bar-wrap">
              <div
                className="bar-fill"
                style={{
                  width: `${s.percent}%`,
                  backgroundColor: BAR_COLORS[s.level],
                }}
              />
            </div>
            <span>{s.percent}%</span>
          </div>
        ))}
        <div className="bar-legend">
          <span>Poor</span>
          <span>Average</span>
          <span>Good</span>
        </div>
      </div>
    </>
  );

  return (
    <div className="dashboard">
      <SideNav />

      <main className="bodys learning-page">
        <div className="learning-header">
          <button className="back-btn" onClick={() => navigate(-1)}>
            ←
          </button>
          <h2 className="learning-title">Learning Recommendations</h2>
          <button
            className={`refresh-btn ${loading ? "spinning" : ""}`}
            onClick={fetchResults}
          >
            <FaSync /> Refresh
          </button>
        </div>

        {!loading && !hasResults && (
          <div className="study-intro">
            <p className="rec-intro">
              Take a practice exam to get personalised recommendations.
            </p>
            <button
              className="start-practice-btn"
              onClick={() => navigate("/practice-exam")}
            >
              Start Practicing
            </button>
          </div>
        )}

        {hasResults && (
          <>
            <p className="rec-intro">
              You have <strong>{needsWork.length} new recommendation
              {needsWork.length === 1 ? "" : "s"}</strong> based on your test
              performances so far
            </p>

            <div
              className="toggle-section"
              onClick={() => setShowPerformance((s) => !s)}
            >
              <span>Show performance report</span>
              {showPerformance ? <FaChevronUp /> : <FaChevronDown />}
            </div>

            {showPerformance && (
              <div className="performance-report">{renderPerformance()}</div>
            )}

            <h3 className="section-heading">Your recommendations</h3>

            {visibleRecommendations.map((rec) => (
              <div key={rec.subject} className="rec-card">
                <div className="rec-icon">{ICONS[rec.level]}</div>
                <div className="rec-body">
                  <p className="rec-title">{rec.message}</p>
                  <p className="rec-sub">
                    {rec.percent}% average across {rec.attempts} question
                    {rec.attempts === 1 ? "" : "s"}. {SUBTITLES[rec.level]}
                  </p>
                  <button
                    className="rec-action-btn"
                    onClick={() =>
                      navigate(
                        `/study-material?subject=${encodeURIComponent(rec.subject)}`
                      )
                    }
                  >
                    Open study material
                  </button>
                </div>
              </div>
            ))}

            {recommendations.length > 1 && (
              <div
                className="toggle-section"
                onClick={() => setShowMore((s) => !s)}
                style={{ marginTop: "10px" }}
              >
                <span>Show {showMore ? "less" : "more"} recommendations</span>
                {showMore ? <FaChevronUp /> : <FaChevronDown />}
              </div>
            )}
          </>
        )}

        {/* Suggested UTME Combinations (still static) */}
        <h3 className="section-heading" style={{ marginTop: "30px" }}>
          Suggested UTME combinations
        </h3>

        <div className="utme-grid">
          <div className="utme-card" onClick={() => navigate("/practice-exam")}>
            <div className="utme-type">
              <FaBook className="utme-icon blue" /> Practice Exam
            </div>
            <p className="utme-name">Computer Sciences</p>
            <p className="utme-meta">4 subjects 12 topics</p>
            <p className="utme-time">
              <FaClock /> 23m
            </p>
          </div>

          <div className="utme-card" onClick={() => navigate("/study-material")}>
            <div className="utme-type">
              <FaFlask className="utme-icon orange" /> Study Material
            </div>
            <p className="utme-name">Petrochemical Engineering</p>
            <p className="utme-meta">Surds & Vector Algebra</p>
            <div className="utme-like">
              <FaThumbsUp />
            </div>
          </div>
        </div>

        {hasResults && (
          <>
            <h3 className="section-heading" style={{ marginTop: "30px" }}>
              Performance report
            </h3>
            <div className="full-performance">{renderPerformance()}</div>
          </>
        )}
      </main>
    </div>
  );
};

export default Learning;