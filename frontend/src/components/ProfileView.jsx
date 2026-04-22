import React from "react";

export default function ProfileView({ student, onEdit }) {
  const { name, email, phone, major, year, gpa, address, bio } = student;

  return (
    <div style={styles.card}>
      {/* Avatar */}
      <div style={styles.avatarWrap}>
        <div style={styles.avatar}>{name.charAt(0)}</div>
      </div>

      <h2 style={styles.name}>{name}</h2>
      <p style={styles.sub}>{major} &bull; {year}</p>
      <p style={styles.bio}>{bio}</p>

      <div style={styles.divider} />

      <div style={styles.grid}>
        <InfoRow label="Email" value={email} />
        <InfoRow label="Phone" value={phone} />
        <InfoRow label="GPA" value={gpa} />
        <InfoRow label="Address" value={address} />
      </div>

      <button style={styles.btn} onClick={onEdit}>Edit Profile</button>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div style={styles.row}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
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
    textAlign: "center",
  },
  avatarWrap: { display: "flex", justifyContent: "center", marginBottom: "16px" },
  avatar: {
    width: "80px", height: "80px", borderRadius: "50%",
    background: "#4f46e5", color: "#fff",
    fontSize: "36px", fontWeight: "700",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  name: { margin: "0 0 4px", fontSize: "24px", color: "#1a1a2e" },
  sub: { margin: "0 0 12px", color: "#6b7280", fontSize: "14px" },
  bio: { color: "#4b5563", fontSize: "14px", marginBottom: "20px" },
  divider: { borderTop: "1px solid #e5e7eb", margin: "0 0 20px" },
  grid: { textAlign: "left", marginBottom: "28px" },
  row: { display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #f3f4f6" },
  label: { color: "#9ca3af", fontSize: "13px", fontWeight: "600", textTransform: "uppercase" },
  value: { color: "#374151", fontSize: "14px", maxWidth: "60%", textAlign: "right" },
  btn: {
    background: "#4f46e5", color: "#fff", border: "none",
    borderRadius: "8px", padding: "12px 32px",
    fontSize: "15px", cursor: "pointer", fontWeight: "600",
  },
};
