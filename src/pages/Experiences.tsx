/* =====================================================
   Experiences Page
   Purpose: Show baking experiences for families, kids,
   friends, and special Nepali-style sessions
===================================================== */
import couple from "../assets/images/couple.jpg"
import family from "../assets/images/family.jpg"
import kids from "../assets/images/kids.jpg"
import group from "../assets/images/group.jpg"






export default function Experiences() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">

      {/* ================= PAGE TITLE ================= */}
      <h1 className="text-3xl font-bold text-center mb-6">
        Baking Experiences
      </h1>
      <p className="text-center max-w-2xl mx-auto mb-16">
        More than a bakery – we create joyful baking moments
        where families, friends, and children bake together
        and celebrate Nepali flavours.
      </p>

      {/* ================= EXPERIENCE CARDS ================= */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

        {/* ================= FAMILY EXPERIENCE ================= */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
          {/* Photo Type: Family baking together in a clean kitchen */}
          <img
            src={family}
            alt="Family Baking Experience"
            className="h-56 w-full object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-3">
              Family Baking Experience 👨‍👩‍👧‍👦
            </h2>
            <p className="text-sm mb-4">
              Spend quality time with your family while learning
              to bake cakes and cookies together. Perfect for
              parents and children.
            </p>
            {/* <button className="px-5 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
              Book Session
            </button> */}
          </div>
        </div>

        {/* ================= KIDS EXPERIENCE ================= */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
          {/* Photo Type: Children decorating cupcakes or cookies */}
          <img
            src={kids}
            alt="Kids Baking Experience"
            className="h-56 w-full object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-3">
              Kids Baking Fun 🧁
            </h2>
            <p className="text-sm mb-4">
              A fun and safe baking session where children can
              decorate cupcakes, learn basics, and enjoy creativity.
            </p>
            {/* <button className="px-5 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
              Book for Kids
            </button> */}
          </div>
        </div>

        {/* ================= FRIENDS / COUPLES ================= */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
          {/* Photo Type: Friends or couple baking together */}
          <img
            src={couple}
            alt="Friends Baking Experience"
            className="h-56 w-full object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-3">
              Friends & Couples 💕
            </h2>
            <p className="text-sm mb-4">
              Bake, laugh, and enjoy a relaxed baking session
              with friends or your special someone.
            </p>
            {/* <button className="px-5 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
              Book Together
            </button> */}
          </div>
        </div>

        {/* ================= NEPALI SPECIAL ================= */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
          {/* Photo Type: Traditional Nepali ingredients or baking */}
          <img
            src="https://images.unsplash.com/photo-1608198093002-ad4e005484ec"
            alt="Nepali Baking Experience"
            className="h-56 w-full object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-3">
              Nepali Flavour Workshop 🇳🇵
            </h2>
            <p className="text-sm mb-4">
              Learn to bake traditional Nepali-inspired items
              like kodo biscuits and carrot cake.
            </p>
            {/* <button className="px-5 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
              Join Workshop
            </button> */}
          </div>
        </div>

        {/* ================= BIRTHDAY / EVENT ================= */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
          {/* Photo Type: Birthday baking party or group celebration */}
          <img
            src="https://images.unsplash.com/photo-1519869325930-281384150729"
            alt="Birthday Baking Party"
            className="h-56 w-full object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-3">
              Birthday Baking Party 🎉
            </h2>
            <p className="text-sm mb-4">
              Celebrate birthdays in a unique way by baking
              and decorating cakes together.
            </p>
            {/* <button className="px-5 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
              Plan Event
            </button> */}
          </div>
        </div>

        {/* ================= CORPORATE / GROUP ================= */}
        <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
          {/* Photo Type: Group baking or team activity */}
          <img
            src={group}
            alt="Group Baking"
            className="h-56 w-full object-cover"
          />
          <div className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-3">
              Group & Team Baking 👥
            </h2>
            <p className="text-sm mb-4">
              Ideal for team bonding, school groups, or
              community gatherings.
            </p>
            {/* <button className="px-5 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
              Contact Us
            </button> */}
          </div>
        </div>

      </div>
    </div>
  );
}
