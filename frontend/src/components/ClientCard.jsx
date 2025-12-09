import React from "react";

export default function ClientCard({ client }) {
  const imgUrl = client.image ? `${process.env.REACT_APP_API_BASE || "http://localhost:4000"}/${client.image}` : "";

  return (
    <div style={{ width: 300, border: "1px solid #ddd", borderRadius: 8, padding: 12 }}>
      {imgUrl && <img src={imgUrl} alt={client.name} style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 6 }} />}
      <h3>{client.name}</h3>
      <h4 style={{ color: "#555" }}>{client.designation}</h4>
      <p>{client.description}</p>
    </div>
  );
}
