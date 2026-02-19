import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaSync, FaChevronDown, FaChevronUp, FaThumbsUp, FaClock, FaBook, FaFlask } from "react-icons/fa";
import { AuthContext } from "../contexts/AuthContext";
import SideNav from "./SideNav";
import "./learning.css";

const Learning = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [showPerformance, setShowPerformance] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [recommendationCount] = useState(3);

  const recommendations = [
    {
      icon: "📘",
      title: "Boost your Mathematics score",
      subtitle: "View study materials to help your Surds and Vector Algebra",
      action: "Open study material",
      route: "/study-material",
    },
    {
      icon: "🧪",
      title: "Improve your Chemistry fundamentals",
      subtitle: "Practice periodic table and chemical bonding questions",
      action: "Open study material",
      route: "/study-material",
    },
    {
      icon: "📗",
      title: "Strengthen English comprehension",
      subtitle: "Review reading passages and grammar rules",
      action: "Open study material",
      route: "/study-material",
    },
  ];

  const visibleRecommendations = showMore ? recommendations : recommendations.slice(0, 1);

  const subjectPerformance = [
    { name: "English Language", score: 72, color: "#0366D6" },
    { name: "Mathematics", score: 58, color: "#0366D6" },
    { name: "Chemistry", score: 45, color: "#0366D6" },
    { name: "Biology", score: 35, color: "#0366D6" },
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <div className="dashboard">
      <SideNav />

      <main className="bodys learning-page">
        <div className="learning-header">
          <button className="back-btn" onClick={() => navigate(-1)}>← </button>
          <h2 className="learning-title">Learning Recommendations</h2>
          <button
            className={`refresh-btn ${refreshing ? "spinning" : ""}`}
            onClick={handleRefresh}
          >
            <FaSync /> Refresh
          </button>
        </div>

        <p className="rec-intro">
          You have <strong>{recommendationCount} new recommendations</strong> based on your test performances so far
        </p>

        {/* Show Performance Report Toggle */}
        <div
          className="toggle-section"
          onClick={() => setShowPerformance(!showPerformance)}
        >
          <span>Show performance report</span>
          {showPerformance ? <FaChevronUp /> : <FaChevronDown />}
        </div>

        {showPerformance && (
          <div className="performance-report">
            <div className="perf-row">
              <span>📋 Total test token</span>
              <span>23</span>
            </div>
            <div className="perf-row">
              <span>🕐 Tests completed on time</span>
              <span>10/20</span>
            </div>
            <div className="perf-subjects">
              <p style={{ marginBottom: "10px", fontWeight: 500 }}>Subjects performance</p>
              {subjectPerformance.map((s) => (
                <div key={s.name} className="perf-subject-row">
                  <span className="subject-tag">{s.name}</span>
                  <div className="bar-wrap">
                    <div
                      className="bar-fill"
                      style={{ width: `${s.score}%`, backgroundColor: s.color }}
                    />
                  </div>
                </div>
              ))}
              <div className="bar-legend">
                <span>Poor</span>
                <span>Average</span>
                <span>Good</span>
              </div>
            </div>
          </div>
        )}

        {/* Recommendations */}
        <h3 className="section-heading">Your recommendations</h3>

        {visibleRecommendations.map((rec, i) => (
          <div key={i} className="rec-card">
            <div className="rec-icon">{rec.icon}</div>
            <div className="rec-body">
              <p className="rec-title">{rec.title}</p>
              <p className="rec-sub">{rec.subtitle}</p>
              <button
                className="rec-action-btn"
                onClick={() => navigate(rec.route)}
              >
                {rec.action}
              </button>
            </div>
          </div>
        ))}

        <div
          className="toggle-section"
          onClick={() => setShowMore(!showMore)}
          style={{ marginTop: "10px" }}
        >
          <span>Show {showMore ? "less" : "more"} recommendations</span>
          {showMore ? <FaChevronUp /> : <FaChevronDown />}
        </div>

        {/* Suggested UTME Combinations */}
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

        {/* Performance Report Section */}
        <h3 className="section-heading" style={{ marginTop: "30px" }}>
          Performance report
        </h3>

        <div className="full-performance">
          <div className="perf-row">
            <span>📋 Total test token</span>
            <span>23</span>
          </div>
          <div className="perf-row">
            <span>🕐 Tests completed on time</span>
            <span>10/20</span>
          </div>
          <div className="perf-subjects" style={{ marginTop: "16px" }}>
            <p style={{ marginBottom: "10px", fontWeight: 500 }}>Subjects performance</p>
            {subjectPerformance.map((s) => (
              <div key={s.name} className="perf-subject-row">
                <span className="subject-tag">{s.name}</span>
                <div className="bar-wrap">
                  <div
                    className="bar-fill"
                    style={{ width: `${s.score}%`, backgroundColor: s.color }}
                  />
                </div>
              </div>
            ))}
            <div className="bar-legend">
              <span>Poor</span>
              <span>Average</span>
              <span>Good</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Learning;
