import React, { useState } from "react";
import { API } from "../api";

export default function ContactForm() {
  const [form, setForm] = useState({ fullName: "", email: "", mobile: "", city: "" });
  const [ok, setOk] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/contact", form);
      setOk("Submitted — thank you!");
      setForm({ fullName: "", email: "", mobile: "", city: "" });
    } catch (err) {
      console.error(err);
      setOk("Error submitting");
    }
  };

  return (
    <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 600 }}>
      <input required placeholder="Full Name" value={form.fullName} onChange={e=>setForm({...form, fullName: e.target.value})} />
      <input required type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
      <input required placeholder="Mobile Number" value={form.mobile} onChange={e=>setForm({...form, mobile: e.target.value})} />
      <input placeholder="City" value={form.city} onChange={e=>setForm({...form, city: e.target.value})} />
      <button type="submit">Submit</button>
      {ok && <div>{ok}</div>}
    </form>
  );
}
