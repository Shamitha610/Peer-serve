import React, { useEffect, useState } from "react";
import { getService, createBooking, getReviews, addReview } from "../api.js";

export default function ServiceDetail({ id, go, onBook }) {
  const [s, setS] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    (async () => {
      setS(await getService(id));
      setReviews(await getReviews(id));
    })();
  }, [id]);

  if (!s) return <p>Loading...</p>;

  return (
    <div style={{ padding: "30px", fontFamily: "'Segoe UI', sans-serif" }}>
      <button
        onClick={() => go("market")}
        style={{
          background: "none",
          border: "none",
          color: "#3498db",
          fontSize: "1rem",
          cursor: "pointer",
          marginBottom: "10px",
        }}
      >
        ← Back
      </button>

      <h2>{s.title}</h2>
      <p>{s.description}</p>
      <p>
        <b>₹{Number(s.price || 0).toFixed(2)}</b> · {s.category || "General"}
      </p>

      <button
        onClick={async () => {
          try {
            const res = await createBooking({ serviceId: id });
            console.log("Booking response:", res);
            if (res.id) {
              onBook(res.id);
            } else {
              alert(res.error || "Booking failed");
            }
          } catch (err) {
            console.error("Booking error:", err);
            alert("Failed to create booking");
          }
        }}
        style={{
          backgroundColor: "#2c3e50",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Book & Chat
      </button>

      <hr style={{ margin: "20px 0" }} />
      <h3>Reviews</h3>

      {reviews.length === 0 && <p>No reviews yet.</p>}

      {reviews.map((r) => (
        <div
          key={r.id}
          style={{
            borderTop: "1px solid #eee",
            padding: "8px 0",
            marginBottom: "5px",
          }}
        >
          <b>{"★".repeat(r.rating)}</b> — {r.reviewer_name}
          <br />
          {r.comment}
        </div>
      ))}

      <div style={{ marginTop: "15px" }}>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            marginRight: "10px",
          }}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>

        <input
          placeholder="Add a comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            width: "250px",
            marginRight: "10px",
          }}
        />

        <button
          onClick={async () => {
            const out = await addReview({ serviceId: id, rating, comment });
            if (out.message) {
              setReviews(await getReviews(id));
              setComment("");
            }
          }}
          style={{
            backgroundColor: "#3498db",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}
