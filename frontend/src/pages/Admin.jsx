import React, { useEffect, useState } from "react";
import { API } from "../api";

export default function Admin() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [subs, setSubs] = useState([]);

  const [projForm, setProjForm] = useState({ name: "", description: "", image: null });
  const [clientForm, setClientForm] = useState({ name: "", designation: "", description: "", image: null });
  const [loading, setLoading] = useState(false);

  const HOST = process.env.REACT_APP_API_BASE || "http://localhost:5000";

  useEffect(() => {
    fetchAll();
  }, []);

  async function fetchAll() {
    try {
      setLoading(true);
      const [pRes, cRes, coRes, sRes] = await Promise.all([
        API.get("/projects"),
        API.get("/clients"),
        API.get("/contact"),
        API.get("/subscribe"),
      ]);
      setProjects(pRes.data || []);
      setClients(cRes.data || []);
      setContacts(coRes.data || []);
      setSubs(sRes.data || []);
    } catch (err) {
      console.error("fetch error", err);
    } finally {
      setLoading(false);
    }
  }

  async function addProject(e) {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("name", projForm.name);
      fd.append("description", projForm.description);
      if (projForm.image) fd.append("image", projForm.image);

      await API.post("/projects", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setProjForm({ name: "", description: "", image: null });
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("Failed to add project");
    }
  }

  async function addClient(e) {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("name", clientForm.name);
      fd.append("designation", clientForm.designation);
      fd.append("description", clientForm.description);
      if (clientForm.image) fd.append("image", clientForm.image);

      await API.post("/clients", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setClientForm({ name: "", designation: "", description: "", image: null });
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("Failed to add client");
    }
  }

  async function delProject(id) {
    if (!confirm("Delete project?")) return;
    await API.delete(`/projects/${id}`);
    fetchAll();
  }

  async function delClient(id) {
    if (!confirm("Delete client?")) return;
    await API.delete(`/clients/${id}`);
    fetchAll();
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Add Project */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-3">Add Project</h2>
          <form onSubmit={addProject} className="space-y-3">
            <input
              required
              className="w-full border rounded px-3 py-2"
              placeholder="Project Name"
              value={projForm.name}
              onChange={(e) => setProjForm({ ...projForm, name: e.target.value })}
            />
            <textarea
              className="w-full border rounded px-3 py-2"
              rows="3"
              placeholder="Description"
              value={projForm.description}
              onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setProjForm({ ...projForm, image: e.target.files[0] })}
            />
            <div className="flex gap-3">
              <button className="bg-orange-500 text-white px-4 py-2 rounded" type="submit">Add Project</button>
              <button
                type="button"
                className="border px-4 py-2 rounded"
                onClick={() => setProjForm({ name: "", description: "", image: null })}
              >
                Reset
              </button>
            </div>
          </form>

          {/* Projects grid */}
          <div className="mt-6">
            <h3 className="font-medium mb-2">Existing Projects</h3>
            {projects.length === 0 && <div className="text-sm text-gray-500">No projects yet.</div>}
            <div className="grid sm:grid-cols-2 gap-4 mt-3">
              {projects.map((p) => (
                <div key={p._id} className="border rounded overflow-hidden bg-gray-50 flex">
                  <img src={p.image || "/placeholder-450x350.png"}
                    className="w-32 h-24 object-cover"
                    alt={p.name}
                  />
                  <div className="p-3 flex-1">
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-xs text-gray-600 line-clamp-3">{p.description}</div>
                    <div className="mt-2 flex gap-2">
                      <button className="text-red-600 text-sm" onClick={() => delProject(p._id)}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add Client */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-3">Add Client</h2>
          <form onSubmit={addClient} className="space-y-3">
            <input
              required
              className="w-full border rounded px-3 py-2"
              placeholder="Client Name"
              value={clientForm.name}
              onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
            />
            <input
              className="w-full border rounded px-3 py-2"
              placeholder="Designation (e.g. CEO)"
              value={clientForm.designation}
              onChange={(e) => setClientForm({ ...clientForm, designation: e.target.value })}
            />
            <textarea
              className="w-full border rounded px-3 py-2"
              rows="3"
              placeholder="Description / testimonial"
              value={clientForm.description}
              onChange={(e) => setClientForm({ ...clientForm, description: e.target.value })}
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setClientForm({ ...clientForm, image: e.target.files[0] })}
            />
            <div className="flex gap-3">
              <button className="bg-orange-500 text-white px-4 py-2 rounded" type="submit">Add Client</button>
              <button
                type="button"
                className="border px-4 py-2 rounded"
                onClick={() => setClientForm({ name: "", designation: "", description: "", image: null })}
              >
                Reset
              </button>
            </div>
          </form>

          {/* Clients grid */}
          <div className="mt-6">
            <h3 className="font-medium mb-2">Existing Clients</h3>
            {clients.length === 0 && <div className="text-sm text-gray-500">No clients yet.</div>}
            <div className="grid sm:grid-cols-2 gap-4 mt-3">
              {clients.map((c) => (
                <div key={c._id} className="border rounded p-3 bg-gray-50 flex gap-3 items-center">
                  <img
                    src={c.image || "/placeholder-450x350.png"}
                    className="w-20 h-20 object-cover rounded-full"
                    alt={c.name}
                  />
                  <div className="flex-1">
                    <div className="font-semibold">{c.name}</div>
                    <div className="text-sm text-gray-500">{c.designation}</div>
                    <div className="text-xs text-gray-600 mt-1 line-clamp-2">{c.description}</div>
                    <div className="mt-2">
                      <button className="text-red-600 text-sm" onClick={() => delClient(c._id)}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Contacts & Subscribers */}
      <div className="mt-10 grid lg:grid-cols-2 gap-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="font-semibold mb-4">Contact Submissions</h3>
          {contacts.length === 0 ? (
            <div className="text-sm text-gray-500">No contacts yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs text-gray-600">
                  <tr>
                    <th className="p-2">Name</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Mobile</th>
                    <th className="p-2">City</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map(c => (
                    <tr key={c._id} className="border-t">
                      <td className="p-2">{c.fullName}</td>
                      <td className="p-2">{c.email}</td>
                      <td className="p-2">{c.mobile}</td>
                      <td className="p-2">{c.city}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <h3 className="font-semibold mb-4">Subscribers</h3>
          {subs.length === 0 ? (
            <div className="text-sm text-gray-500">No subscribers yet.</div>
          ) : (
            <ul className="space-y-2">
              {subs.map(s => (
                <li key={s._id} className="flex justify-between items-center border rounded p-2">
                  <span>{s.email}</span>
                  <span className="text-xs text-gray-400">{new Date(s.createdAt).toLocaleString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 text-right text-sm text-gray-500">Tip: Upload images to add nice thumbnails. For production use S3.</div>
    </div>
  );
}
