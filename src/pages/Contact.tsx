/* =====================================================
   Contact Page
   Purpose: Allow users to contact the bakery, ask
   questions, or enquire about baking experiences
===================================================== */

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      {/* ================= PAGE TITLE ================= */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Contact Us
      </h1>
      <p className="text-center max-w-2xl mx-auto mb-16">
        Have a question, want to book a baking experience,
        or order a custom cake? We’d love to hear from you.
      </p>

      {/* ================= MAIN SECTION ================= */}
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* ================= LEFT: IMAGE ================= */}
        {/* Photo Type: Bakery storefront, counter, or friendly staff */}
        <img
          src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec"
          alt="Bakery Contact"
          className="rounded-2xl shadow-lg"
        />

        {/* ================= RIGHT: CONTACT FORM ================= */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <h2 className="text-2xl font-semibold mb-6">
            Get in Touch 📩
          </h2>

          <form className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+977-XXXXXXXX"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-1">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your enquiry or booking request..."
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-amber-600 text-white py-3 rounded-lg hover:bg-amber-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* ================= CONTACT INFO ================= */}
      <section className="mt-20 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="font-semibold mb-2">📍 Location</h3>
          <p className="text-sm">
            Kathmandu, Nepal
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="font-semibold mb-2">📞 Phone</h3>
          <p className="text-sm">
            +977-9862107636
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="font-semibold mb-2">📧 Email</h3>
          <p className="text-sm">
            merobake@gmail.com
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="font-semibold mb-2">⏰ Opening Hours</h3>
          <p className="text-sm">
            Sun – Sat<br />
            9:00 AM – 7:00 PM
          </p>
        </div>

      </section>
    </div>
  );
}
