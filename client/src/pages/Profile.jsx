import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Profile({ token }) {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", bio: "", institution_id: "" });

  useEffect(() => {
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get("/api/profile/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
        setForm({
          name: res.data.name,
          bio: res.data.bio || "",
          institution_id: res.data.institution_id || "",
        });
      } catch (err) {
        console.error(err);
        setProfile({ error: "Failed to load profile" });
      }
    };
    fetchProfile();
  }, [token]);

  const saveProfile = async () => {
    try {
      await axios.put("/api/profile/me", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditing(false);
      setProfile({ ...profile, ...form });
    } catch (err) {
      console.error(err);
      alert("Failed to save profile");
    }
  };

  if (!profile) return <p>Loading profile...</p>;
  if (profile.error) return <p>{profile.error}</p>;

  // ✅ Internal CSS styles
  const styles = {
    container: {
      maxWidth: "600px",
      margin: "50px auto",
      padding: "30px",
      background: "linear-gradient(135deg, #ecf0f1, #ffffff)",
      borderRadius: "16px",
      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#2c3e50",
    },
    heading: {
      textAlign: "center",
      fontSize: "1.8rem",
      marginBottom: "25px",
      color: "#2c3e50",
    },
    infoText: {
      background: "#f9f9f9",
      padding: "10px 15px",
      borderRadius: "8px",
      marginBottom: "12px",
      border: "1px solid #ddd",
    },
    label: {
      fontWeight: "600",
      color: "#34495e",
    },
    input: {
      width: "100%",
      padding: "10px 12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "1rem",
      marginBottom: "12px",
      outline: "none",
      transition: "border-color 0.3s ease",
    },
    textarea: {
      width: "100%",
      minHeight: "80px",
      padding: "10px 12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "1rem",
      resize: "vertical",
      marginBottom: "12px",
      outline: "none",
    },
    buttonGroup: {
      display: "flex",
      justifyContent: "center",
      gap: "10px",
      marginTop: "10px",
    },
    button: {
      backgroundColor: "#2c3e50",
      color: "white",
      border: "none",
      borderRadius: "8px",
      padding: "10px 20px",
      cursor: "pointer",
      fontSize: "1rem",
      transition: "all 0.3s ease",
    },
    buttonHover: {
      backgroundColor: "#3498db",
      transform: "translateY(-2px)",
    },
  };

  const [saveHover, setSaveHover] = useState(false);
  const [cancelHover, setCancelHover] = useState(false);
  const [editHover, setEditHover] = useState(false);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>My Profile</h2>

      {!editing ? (
        <div>
          <p style={styles.infoText}>
            <span style={styles.label}>Name:</span> {profile.name}
          </p>
          <p style={styles.infoText}>
            <span style={styles.label}>Email:</span> {profile.email}
          </p>
          <p style={styles.infoText}>
            <span style={styles.label}>Institution ID:</span>{" "}
            {profile.institution_id}
          </p>
          <p style={styles.infoText}>
            <span style={styles.label}>Bio:</span>{" "}
            {profile.bio || "No bio yet."}
          </p>

          <div style={styles.buttonGroup}>
            <button
              style={{
                ...styles.button,
                ...(editHover ? styles.buttonHover : {}),
              }}
              onMouseEnter={() => setEditHover(true)}
              onMouseLeave={() => setEditHover(false)}
              onClick={() => setEditing(true)}
            >
              Edit Profile
            </button>
          </div>
        </div>
      ) : (
        <div>
          <input
            type="text"
            style={styles.input}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
          />
          <textarea
            style={styles.textarea}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
            placeholder="Your bio"
          />
          <input
            type="number"
            style={styles.input}
            value={form.institution_id}
            onChange={(e) =>
              setForm({ ...form, institution_id: e.target.value })
            }
            placeholder="Institution ID"
          />

          <div style={styles.buttonGroup}>
            <button
              style={{
                ...styles.button,
                ...(saveHover ? styles.buttonHover : {}),
              }}
              onMouseEnter={() => setSaveHover(true)}
              onMouseLeave={() => setSaveHover(false)}
              onClick={saveProfile}
            >
              Save
            </button>
            <button
              style={{
                ...styles.button,
                backgroundColor: "#7f8c8d",
                ...(cancelHover ? { backgroundColor: "#95a5a6" } : {}),
              }}
              onMouseEnter={() => setCancelHover(true)}
              onMouseLeave={() => setCancelHover(false)}
              onClick={() => setEditing(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
