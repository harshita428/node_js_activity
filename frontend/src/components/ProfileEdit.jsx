import React, { useState } from "react";

const FIELDS = [
  { key: "name", label: "Full Name", type: "text" },
  { key: "email", label: "Email", type: "email" },
  { key: "phone", label: "Phone", type: "text" },
  { key: "major", label: "Major", type: "text" },
  { key: "year", label: "Year", type: "text" },
  { key: "gpa", label: "GPA", type: "text" },
  { key: "address", label: "Address", type: "text" },
  { key: "bio", label: "Bio", type: "textarea" },
];

export default function ProfileEdit({ student, onSave, onCancel }) {
  const [form, setForm] = useState({ ...student });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div style={styles.card}>
      <h2 style={styles.title}>Edit Profile</h2>
      <form onSubmit={handleSubmit}>
        {FIELDS.map(({ key, label, type }) => (
          <div key={key} style={styles.field}>
            <label style={styles.label} htmlFor={key}>{label}</label>
            {type === "textarea" ? (
              <textarea
                id={key} name={key} value={form[key] || ""}
                onChange={handleChange} style={{ ...styles.input, height: "80px", resize: "vertical" }}
              />
            ) : (
              <input
                id={key} name={key} type={type}
                value={form[key] || ""} onChange={handleChange}
                style={styles.input} required={key === "name" || key === "email"}
              />
            )}
          </div>
        ))}
        <div style={styles.actions}>
          <button type="button" style={styles.cancelBtn} onClick={onCancel}>Cancel</button>
          <button type="submit" style={styles.saveBtn}>Save Changes</button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  card: {
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
    padding: "40px 36px",
    width: "100%",
    maxWidth: "520px",
  },
  title: { margin: "0 0 24px", fontSize: "22px", color: "#1a1a2e" },
  field: { marginBottom: "16px" },
  label: { display: "block", fontSize: "13px", fontWeight: "600", color: "#6b7280", marginBottom: "6px", textTransform: "uppercase" },
  input: {
    width: "100%", padding: "10px 12px", borderRadius: "8px",
    border: "1px solid #d1d5db", fontSize: "14px", color: "#374151",
    boxSizing: "border-box", outline: "none",
  },
  actions: { display: "flex", gap: "12px", marginTop: "24px", justifyContent: "flex-end" },
  cancelBtn: {
    background: "#f3f4f6", color: "#374151", border: "none",
    borderRadius: "8px", padding: "10px 24px", fontSize: "14px", cursor: "pointer",
  },
  saveBtn: {
    background: "#4f46e5", color: "#fff", border: "none",
    borderRadius: "8px", padding: "10px 24px", fontSize: "14px", cursor: "pointer", fontWeight: "600",
  },
};
