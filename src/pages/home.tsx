import { Link } from "react-router-dom";
import carrot from "../assets/images/carrot.jpg";
import kajucake from "../assets/images/kajucake.jpg";
import kodo from "../assets/images/kodo.png"
import couple from "../assets/images/couple.jpg"
export default function Home() {
  return (
    <div className="w-full">

      {/* ================= HERO SECTION ================= */}
      {/* Photo Type: Wide hero image of bakery interior or people baking together */}
      <section
        className="h-[90vh] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1608198093002-ad4e005484ec)",
        }}
      >
        <div className="bg-white/80 p-10 rounded-2xl text-center max-w-2xl shadow-lg">
          <h1 className="text-4xl font-bold mb-4">
           MERO BAKE
           <h3 className="text-xl font-bold mb-4">Bake your story</h3>
          </h1>
          <p className="text-lg mb-6">
            Bake together • Taste Nepal • Create memories with loved ones
          </p>
          <Link
            to="/experiences"
            className="px-6 py-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition"
          >
           Baking Experience
          </Link>
        </div>
      </section>

      {/* ================= NEPALI FLAVOURS ================= */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Authentic Nepali Flavours 🇳🇵
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {/* Photo Type: Close-up of carrot cake slice with natural lighting */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              src={carrot}
              alt="Carrot Cake"
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-semibold text-xl">Carrot Cake</h3>
              <p className="text-sm mt-2">
                Moist, healthy and inspired by traditional Nepali taste.
              </p>
            </div>
          </div>

          {/* Photo Type: Rich kaju (cashew) cake showing texture and nuts */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              src={kajucake}
              alt="Kaju Cake"
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-semibold text-xl">Kaju Cake</h3>
              <p className="text-sm mt-2">
                Rich cashew flavour blended with modern baking.
              </p>
            </div>
          </div>

          {/* Photo Type: Traditional-style biscuits or millet cookies on wooden tray */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              src={kodo}
              alt="Kodo Biscuit"
              className="h-56 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="font-semibold text-xl">Kodo Biscuits</h3>
              <p className="text-sm mt-2">
                Traditional millet biscuits – healthy and tasty.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ================= BAKING EXPERIENCE ================= */}
      <section className="bg-[#FFF7ED] py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Photo Type: Family, friends, or children baking together */}
          <img
            src={couple}
            alt="Baking Together"
            className="rounded-2xl shadow-lg"
          />

          <div>
            <h2 className="text-3xl font-bold mb-4">
              Bake With Your Loved Ones ❤️
            </h2>
            <p className="mb-6">
              Our baking sessions are perfect for families, friends,
              couples, and children. Learn, bake, laugh, and take home
              sweet memories.
            </p>
            <Link
              to="/experiences"
              className="px-6 py-3 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition"
            >
              Explore Experiences
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
