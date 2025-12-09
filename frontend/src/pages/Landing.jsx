import React, { useEffect, useState } from "react";
import { API } from "../api";

export default function Landing() {
  const [projects, setProjects] = useState([]);
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({ fullName: "", email: "", mobile: "", city: "" });
  const [newsletter, setNewsletter] = useState("");

  const HOST = process.env.REACT_APP_API_BASE || "http://localhost:4000";

  useEffect(() => {
    API.get("/projects").then(res => setProjects(res.data));
    API.get("/clients").then(res => setClients(res.data));
  }, []);

  const submitContact = async (e) => {
    e.preventDefault();
    await API.post("/contact", form);
    alert("Contact submitted");
    setForm({ fullName: "", email: "", mobile: "", city: "" });
  };

  const subscribe = async (e) => {
    e.preventDefault();
    await API.post("/subscribe", { email: newsletter });
    alert("Subscribed");
    setNewsletter("");
  };

  return (
    <div className="bg-white">

      <section
        className="relative min-h-[90vh] bg-cover bg-center flex items-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')" }}
      >
        <div className="max-w-7xl mx-auto w-full px-8 flex justify-between items-center">
          <div className="text-white w-1/2">
            <h1 className="text-5xl font-extrabold mb-4">Consultation, Design & Marketing</h1>
            <p className="text-lg">Helping brands grow through creativity & innovation.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-2xl w-96">
            <h3 className="font-bold mb-4 text-lg">Get a Free Consultation</h3>
            <form className="space-y-3" onSubmit={submitContact}>
              <input className="w-full p-2 border rounded" placeholder="Full Name"
                value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})}/>
              <input className="w-full p-2 border rounded" placeholder="Email"
                value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
              <input className="w-full p-2 border rounded" placeholder="Mobile"
                value={form.mobile} onChange={e=>setForm({...form, mobile:e.target.value})}/>
              <input className="w-full p-2 border rounded" placeholder="City"
                value={form.city} onChange={e=>setForm({...form, city:e.target.value})}/>
              <button className="w-full bg-orange-500 text-white py-2 font-semibold">Get Consultation</button>
            </form>
          </div>
        </div>
      </section>

      {/* ✅ WHY CHOOSE US + ABOUT US (DESIGNED VERSION) */}
      <section id="services" className="relative bg-white py-28 overflow-hidden">

        {/* Decorative background circles */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-blue-200 rounded-full"></div>
          <div className="absolute bottom-20 right-20 w-60 h-60 bg-blue-100 rounded-full"></div>
        </div>

        <div id="service" className="relative z-10 max-w-7xl mx-auto px-6">

          {/* WHY CHOOSE US */}
          <div className="text-center mb-24">
            <h2 className="text-3xl font-bold text-blue-700">Why Choose Us?</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mt-3 mb-12"></div>

            <div className="grid md:grid-cols-3 gap-10">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-50 rounded-full text-blue-600 text-2xl">🏠</div>
                <h3 className="font-bold text-lg mb-2">Potential ROI</h3>
                <p className="text-gray-600 text-sm">
                  We maximize property returns with data-driven investment and market insights.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-50 rounded-full text-blue-600 text-2xl">🎨</div>
                <h3 className="font-bold text-lg mb-2">Design</h3>
                <p className="text-gray-600 text-sm">
                  Our premium designs enhance buyer perception and emotional engagement.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-50 rounded-full text-blue-600 text-2xl">📈</div>
                <h3 className="font-bold text-lg mb-2">Marketing</h3>
                <p className="text-gray-600 text-sm">
                  Strategic digital campaigns that convert visitors into real buyers.
                </p>
              </div>
            </div>
          </div>

          {/* ✅ IMAGE COMPOSITION */}
          <div className="relative flex justify-center items-center mb-24 gap-12">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa"
            className="w-64 h-64 object-cover rounded-2xl shadow-xl"
          />

          <img
            src="https://images.unsplash.com/photo-1570129477492-45c003edd2be"
            className="w-64 h-64 object-cover rounded-2xl shadow-xl"
          />

          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            className="w-64 h-64 object-cover rounded-2xl shadow-xl"
          />

        </div>


          {/* ✅ ABOUT US */}
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-blue-700">About Us</h2>
            <div className="w-16 h-1 bg-blue-600 mx-auto mt-3 mb-8"></div>

            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              Fifteen years of experience in real estate consulting, design, and marketing.
              We specialize in delivering high-quality services to build relationships with
              clients and promote transparency, maintaining relationships through consistent
              and effective communication.
            </p>

            <button className="border border-blue-600 text-blue-600 px-8 py-2 rounded hover:bg-blue-600 hover:text-white transition">
              LEARN MORE
            </button>
          </div>

        </div>
      </section>


      

      <section id="projects" className="py-20 bg-gray-100">
        <h2 className="text-3xl text-center font-bold mb-10">Our Projects</h2>
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-6 px-8">
          {projects.map(p=>(
            <div key={p._id} className="bg-white rounded-xl shadow overflow-hidden">
            <img
              src={p.image}
              className="h-44 w-full object-cover"
              alt={p.name}
            />              
              <div className="p-4">
                <h3 className="font-bold">{p.name}</h3>
                <p className="text-sm text-gray-600 mt-2">{p.description}</p>
                <button className="mt-3 bg-orange-500 text-white px-4 py-2">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="clients" className="py-20 bg-white">
        <h2 className="text-3xl text-center font-bold mb-10">Happy Clients</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-3 gap-8 px-6">
          {clients.map(c=>(
            <div key={c._id} className="bg-white p-6 shadow rounded-xl text-center">
            <img src={c.image} className="w-20 h-20 mx-auto rounded-full object-cover" alt={c.name} />              <p className="text-sm mt-3 text-gray-600">{c.description}</p>
              <h4 className="font-bold mt-2">{c.name}</h4>
              <p className="text-sm text-gray-500">{c.designation}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-blue-600 py-16 text-white text-center">
        <h2 className="text-2xl font-bold mb-4">Subscribe to our Newsletter</h2>
        <form onSubmit={subscribe} className="flex justify-center gap-4">
          <input className="p-3 w-80 text-black rounded" placeholder="Enter Email"
            value={newsletter} onChange={e=>setNewsletter(e.target.value)}/>
          <button className="bg-orange-500 px-6 font-bold">Subscribe</button>
        </form>
      </section>
    </div>
  );
}
