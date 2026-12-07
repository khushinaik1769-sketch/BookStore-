import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("✅ Message Sent Successfully!");

    setForm({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="max-w-6xl mx-auto py-16 px-5">

      {/* Heading */}

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">
          Contact <span className="text-pink-500">Us</span>
        </h1>

        <p className="text-gray-500 mt-3">
          Have questions about books, orders, or delivery? We're here to help!
        </p>
      </div>

      {/* Main Section */}

      <div className="grid md:grid-cols-2 gap-10">

        {/* Left Side */}

        <div className="bg-white shadow-xl rounded-xl p-8">

          <h2 className="text-3xl font-bold mb-6">
            📚 Book Store Information
          </h2>

          <div className="space-y-6">

            <div>
              <h3 className="font-bold text-xl">📍 Address</h3>

              <p className="text-gray-600 mt-2">
                Book World Store
                <br />
                FC Road, Shivajinagar
                <br />
                Pune, Maharashtra - 411005
                <br />
                India
              </p>
            </div>

            <div>
              <h3 className="font-bold text-xl">📞 Phone</h3>

              <p className="text-gray-600 mt-2">
                +91 98765 43210
              </p>
            </div>

            <div>
              <h3 className="font-bold text-xl">📧 Email</h3>

              <p className="text-gray-600 mt-2">
                support@bookworld.com
              </p>
            </div>

            <div>
              <h3 className="font-bold text-xl">🕒 Opening Hours</h3>

              <p className="text-gray-600 mt-2">
                Monday - Saturday : 9:00 AM - 8:00 PM
              </p>

              <p className="text-gray-600">
                Sunday : 10:00 AM - 6:00 PM
              </p>
            </div>

            <div>
              <h3 className="font-bold text-xl">🌐 Follow Us</h3>

              <div className="flex gap-6 mt-3 text-2xl">
                <span className="cursor-pointer hover:text-pink-500">
                  📸
                </span>

                <span className="cursor-pointer hover:text-blue-600">
                  👍
                </span>

                <span className="cursor-pointer hover:text-sky-500">
                  🐦
                </span>

                <span className="cursor-pointer hover:text-blue-700">
                  💼
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="bg-white shadow-xl rounded-xl p-8">

          <h2 className="text-3xl font-bold mb-6">
            Send Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              minLength={3}
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              pattern="[0-9]{10}"
              maxLength={10}
              title="Enter 10 digit phone number"
              value={form.phone}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
              value={form.message}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-black"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;

