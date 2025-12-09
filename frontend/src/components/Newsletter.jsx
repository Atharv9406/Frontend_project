import React, { useState } from "react";
import { API } from "../api";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const subscribe = async (e) => {
    e.preventDefault();
    try {
      await API.post("/subscribe", { email });
      setMsg("Subscribed!");
      setEmail("");
    } catch (err) {
      console.error(err);
      setMsg("Subscribe failed");
    }
  };

  return (
    <form onSubmit={subscribe} style={{ display: "flex", gap: 8, maxWidth: 600 }}>
      <input required type="email" placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} />
      <button type="submit">Subscribe</button>
      {msg && <div>{msg}</div>}
    </form>
  );
}
