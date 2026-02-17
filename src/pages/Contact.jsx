import React from "react";

const Contact = () => {
  return (
    <div className="bg-white text-gray-800">

      {/* Hero Section */}
      <section className="bg-gray-100 py-24 px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Contact Us
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          We'd love to hear from you. Get in touch with our team for any questions or support.
        </p>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Form */}
          <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6">Send a Message</h2>

            <form className="space-y-6">
              <div>
                <label className="block mb-2 font-medium">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Subject</label>
                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Message</label>
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>

            <div className="space-y-6 text-gray-600">
              <div>
                <h3 className="font-semibold text-gray-800">Address</h3>
                <p>123 Fashion Street, New Delhi, India</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">Email</h3>
                <p>support@forever.com</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">Phone</h3>
                <p>+91 9876543210</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800">Working Hours</h3>
                <p>Monday - Saturday: 9:00 AM - 8:00 PM</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Map Section */}
      <section className="px-6 pb-20 max-w-6xl mx-auto">
        <div className="rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923064347!2d77.0688992!3d28.5272806"
            width="100%"
            height="350"
            allowFullScreen=""
            loading="lazy"
            className="border-0"
          ></iframe>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 FOREVER. All rights reserved.</p>
      </footer>

    </div>
  );
};

export default Contact;
