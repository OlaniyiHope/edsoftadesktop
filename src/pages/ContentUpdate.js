import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

const APP_VERSION = "2.0.123";

// Returns > 0 if a is newer than b, < 0 if older, 0 if equal
const compareVersions = (a = "0", b = "0") => {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pa[i] || 0) - (pb[i] || 0);
    if (diff) return diff;
  }
  return 0;
};

export default function ContentUpdate() {
  const navigate = useNavigate();

  // checking | upToDate | available | downloading | done | expired | error
  const [phase, setPhase] = useState("checking");
  const [info, setInfo] = useState(null);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [message, setMessage] = useState("");

  const checkNow = useCallback(async () => {
    setPhase("checking");
    setMessage("");

    try {
      const res = await window.api.checkForUpdates();

      if (res.licenseExpired) {
        setPhase("expired");
        return;
      }
      if (!res.status) {
        setMessage(res.message);
        setPhase("error");
        return;
      }

      setInfo(res);

      const appUpdate = compareVersions(res.appVersion, APP_VERSION) > 0;
      const contentUpdate = res.contentVersion !== res.currentContentVersion;

      setPhase(appUpdate || contentUpdate ? "available" : "upToDate");
    } catch (err) {
  console.error("Update check failed:", err);
  setMessage(err.message);
  setPhase("error");
}
  }, []);

  useEffect(() => {
    checkNow();
  }, [checkNow]);

  const downloadContent = async () => {
    setPhase("downloading");
    setProgress({ done: 0, total: info?.files?.length || 0 });

    const unsubscribe = window.api.onUpdateProgress(setProgress);

    try {
      const res = await window.api.downloadContentUpdate({
        files: info.files || [],
        contentVersion: info.contentVersion,
      });

      if (!res.status) throw new Error(res.message);

      setInfo((prev) => ({ ...prev, currentContentVersion: info.contentVersion }));
      setPhase("done");
    } catch (err) {
      setMessage(err.message || "Update failed. Please try again.");
      setPhase("error");
    } finally {
      unsubscribe();
    }
  };

  const percent = progress.total
    ? Math.round((progress.done / progress.total) * 100)
    : 0;

  const appUpdate = info && compareVersions(info.appVersion, APP_VERSION) > 0;
  const contentUpdate = info && info.contentVersion !== info.currentContentVersion;

  return (
    <div className="settings-wrapper">
      <div className="settings-header">
        <button className="back-arrow" onClick={() => navigate(-1)}>←</button>
        <h2>Content Update</h2>
        <span />
      </div>

      {phase === "checking" && (
        <div className="settings-group" style={{ textAlign: "center" }}>
          <h3>Checking for updates</h3>
          <div style={barStyles.track}>
            <div style={{ ...barStyles.fill, width: "40%" }} />
          </div>
        </div>
      )}

      {phase === "upToDate" && (
        <div className="settings-group" style={{ textAlign: "center" }}>
          <h3>Your content is up to date</h3>
          <p>Version {APP_VERSION}</p>
          <button className="outline-btn" onClick={checkNow}>
            Check for update
          </button>
        </div>
      )}

      {phase === "available" && (
        <div className="settings-group">
          <h3 style={{ textAlign: "center" }}>New content available</h3>

          {appUpdate && (
            <div className="info-card">
              <strong>App update {info.appVersion}</strong>
              {info.appNotes?.map((note, i) => <p key={i}>{note}</p>)}
              <button
                className="primary-btn-sm"
                onClick={() => window.api.openExternal(info.appDownloadUrl)}
              >
                Download app
              </button>
            </div>
          )}

          {contentUpdate && (
            <div className="info-card">
              <strong>Content {info.contentVersion}</strong>
              {info.contentNotes?.map((note, i) => <p key={i}>{note}</p>)}
              <button className="primary-btn-sm" onClick={downloadContent}>
                Download and update
              </button>
            </div>
          )}
        </div>
      )}

      {phase === "downloading" && (
        <div className="settings-group" style={{ textAlign: "center" }}>
          <h3>Applying updates</h3>
          <div style={barStyles.track}>
            <div style={{ ...barStyles.fill, width: `${percent}%` }} />
          </div>
          <p>{percent}%</p>
        </div>
      )}

      {phase === "done" && (
        <div className="settings-group" style={{ textAlign: "center" }}>
          <h3>Content updated</h3>
          <p>Your new topics and corrections are ready to use.</p>
          <button className="outline-btn" onClick={checkNow}>
            Check again
          </button>
        </div>
      )}

      {phase === "expired" && (
        <div className="settings-group" style={{ textAlign: "center" }}>
          <h3>Your subscription license has expired</h3>
          <p>Subscribe to gain access to new and updated exam content.</p>
          <button className="primary-btn-sm" onClick={() => navigate("/payment")}>
            Renew subscription
          </button>
        </div>
      )}

      {phase === "error" && (
        <div className="settings-group" style={{ textAlign: "center" }}>
          <h3>Update failed</h3>
          <p>{message}</p>
          <button className="outline-btn" onClick={checkNow}>
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

const barStyles = {
  track: {
    height: 6,
    background: "#e5e7eb",
    borderRadius: 4,
    margin: "16px auto",
    maxWidth: 320,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    background: "#0366D6",
    transition: "width 0.3s ease",
  },
};