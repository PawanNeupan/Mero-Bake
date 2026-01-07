/* =====================================================
   About Page
   Purpose: Tell the story of the bakery, its vision,
   Nepali inspiration, and experience-based concept
===================================================== */

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      {/* ================= PAGE TITLE ================= */}
      <h1 className="text-3xl font-bold text-center mb-6">
        About Bake It Yourself
      </h1>
      <p className="text-center max-w-3xl mx-auto mb-16">
        Bake It Yourself is not just a bakery. It is a place
        where people come together to bake, learn, and create
        sweet memories while enjoying authentic Nepali flavours.
      </p>

      {/* ================= STORY SECTION ================= */}
      <section className="grid md:grid-cols-2 gap-12 items-center mb-20">

        {/* Photo Type: Bakery interior or baker preparing dough */}
        <img
          src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec"
          alt="Our Bakery"
          className="rounded-2xl shadow-lg"
        />

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Our Story
          </h2>
          <p className="mb-4">
            The idea of Bake It Yourself was born from a simple
            belief: baking is more meaningful when shared.
            Inspired by Nepali culture, where food brings
            families and communities together, we created
            a bakery that offers both delicious products
            and memorable experiences.
          </p>
          <p>
            From traditional carrot cake to healthy kodo
            biscuits, our recipes blend local ingredients
            with modern baking techniques.
          </p>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="grid md:grid-cols-2 gap-12 mb-20">

        {/* Mission */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h3 className="text-xl font-semibold mb-3">
            Our Mission 🎯
          </h3>
          <p>
            To create a warm and welcoming space where people
            of all ages can enjoy baking together, learn new
            skills, and experience the rich flavours of Nepal
            through freshly baked products.
          </p>
        </div>

        {/* Vision */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h3 className="text-xl font-semibold mb-3">
            Our Vision 🌱
          </h3>
          <p>
            To become a unique bakery brand that celebrates
            Nepali ingredients, promotes healthy baking,
            and builds strong connections between families,
            friends, and communities.
          </p>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="mb-20">
        <h2 className="text-2xl font-semibold text-center mb-10">
          Why Choose Us?
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">

          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="font-semibold mb-2">
              Nepali Flavours 🇳🇵
            </h4>
            <p className="text-sm">
              Traditional ingredients like kodo, carrot,
              and cashew with a modern twist.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="font-semibold mb-2">
              Baking Experiences 👩‍🍳
            </h4>
            <p className="text-sm">
              Hands-on baking sessions for families,
              kids, and friends.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="font-semibold mb-2">
              Healthy Choices 🌾
            </h4>
            <p className="text-sm">
              We focus on fresh, local, and healthier
              ingredients whenever possible.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <h4 className="font-semibold mb-2">
              Community Focus ❤️
            </h4>
            <p className="text-sm">
              A place where people connect, celebrate,
              and create memories together.
            </p>
          </div>

        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="bg-[#FFF7ED] rounded-2xl p-12 text-center">
        <h2 className="text-2xl font-bold mb-4">
          Come Bake With Us!
        </h2>
        <p className="mb-6 max-w-2xl mx-auto">
          Whether you want to enjoy our bakery products
          or experience baking with your loved ones,
          Bake It Yourself welcomes you with open arms.
        </p>
        <a
          href="/experiences"
          className="inline-block px-6 py-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition"
        >
          Explore Experiences
        </a>
      </section>

    </div>
  );
}
