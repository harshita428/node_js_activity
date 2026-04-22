import React, { useEffect, useState } from "react";
import ProfileView from "./components/ProfileView";
import ProfileEdit from "./components/ProfileEdit";

export default function App() {
  const [student, setStudent] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/student")
      .then((res) => res.json())
      .then((data) => { setStudent(data); setLoading(false); })
      .catch(() => { setError("Failed to load profile."); setLoading(false); });
  }, []);

  const handleSave = async (updated) => {
    const res = await fetch("/api/student", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    const data = await res.json();
    setStudent(data);
    setEditing(false);
  };

  if (loading) return <div style={styles.center}>Loading...</div>;
  if (error) return <div style={styles.center}>{error}</div>;

  return (
    <div style={styles.page}>
      {editing ? (
        <ProfileEdit student={student} onSave={handleSave} onCancel={() => setEditing(false)} />
      ) : (
        <ProfileView student={student} onEdit={() => setEditing(true)} />
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f0f4f8",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 16px",
    fontFamily: "'Segoe UI', sans-serif",
  },
  center: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    fontSize: "18px",
    color: "#555",
  },
};
