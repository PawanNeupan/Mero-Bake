import { useState } from "react";
import carrot from "../assets/images/carrot.jpg";
import kajucake from "../assets/images/kajucake.jpg";
import kodo from "../assets/images/kodo.png"
import Butterscotch from "../assets/images/Butterscotch.jpg"
import chocolate from "../assets/images/chocolate.jpg"
import Butter from "../assets/images/Butter.jpg"
import Chocolate_Chip_Cookies from "../assets/images/Chocolate Chip Cookies.jpg"
import BlackForestCake from "../assets/images/Black Forest Cake.jpg"
import Red_Velvet_Cake from "../assets/images/Red_Velvet_Cake.jpg"
import Pineapple from "../assets/images/Pineapple.jpg"
import Strawberry from "../assets/images/Strawberry.jpg"
import fruit from "../assets/images/fruit.jpg"
import EgglessVanillaCake from "../assets/images/Eggless Vanilla Cake.jpg"



/* ================= TYPES ================= */
type Category = "cake" | "cookie" | "special";

interface Product {
  id: number;
  name: string;
  category: Category;
  image: string;
  description: string;
}

/* ================= PRODUCT DATA ================= */
const products: Product[] = [
  {
    id: 1,
    name: "Carrot Cake",
    category: "special",
    // Photo Type: Close-up slice of carrot cake with cream frosting
    image:carrot,
    description: "Moist carrot cake inspired by Nepali home-style baking.",
  },
  {
    id: 2,
    name: "Kaju Cake",
    category: "special",
    // Photo Type: Cashew cake showing nut texture
    image:kajucake,
    description: "Rich cashew-flavoured cake with smooth cream layers.",
  },
  {
    id: 3,
    name: "Chocolate Fudge Cake",
    category: "cake",
    // Photo Type: Chocolate cake with dark frosting
    image:chocolate,
    description: "Classic chocolate cake loved by kids and adults.",
  },
  {
    id: 4,
    name: "Butterscotch Cake",
    category: "cake",
    // Photo Type: Celebration cake with minimal decoration
    image:Butterscotch,
    description: "Perfect Butterscotch for birthdays and family celebrations.",
  },
  {
    id: 5,
    name: "Kodo Biscuits",
    category: "cookie",
    // Photo Type: Rustic millet cookies on wooden plate
    image:kodo,
    description: "Traditional Nepali millet biscuits – healthy & tasty.",
  },
  {
    id: 6,
    name: "Butter Cookies",
    category: "cookie",
    // Photo Type: Golden butter cookies stacked
    image:Butter,
    description: "Crispy butter cookies baked fresh daily.",
  },
  {
    id: 7,
    name: "Chocolate Chip Cookies",
    category: "cookie",
    // Photo Type: Cookies with visible chocolate chips
    image:Chocolate_Chip_Cookies,
    description: "Soft cookies loaded with chocolate chips.",
  },
  {
  id: 9,
  name: "Black Forest Cake",
  category: "cake",
  // Photo Type: Chocolate cake with cherries and cream layers
  image:BlackForestCake,
  description: "Classic black forest cake with rich chocolate and cherries.",
},
{
  id: 10,
  name: "Red Velvet Cake",
  category: "cake",
  // Photo Type: Red velvet cake slice with cream cheese frosting
  image:Red_Velvet_Cake,
  description: "Soft red velvet cake with smooth cream cheese frosting.",
},
{
  id: 11,
  name: "Pineapple Cream Cake",
  category: "cake",
  // Photo Type: Light yellow pineapple cake with whipped cream
  image:Pineapple,
  description: "Fresh pineapple-flavoured cake, light and refreshing.",
},
{
  id: 12,
  name: "Strawberry Fresh Cream Cake",
  category: "cake",
  // Photo Type: Strawberry cake topped with fresh strawberries
  image:Strawberry,
  description: "Fresh cream cake topped with juicy strawberries.",
},
{
  id: 13,
  name: "Chocolate Truffle Cake",
  category: "cake",
  // Photo Type: Dark chocolate truffle cake with glossy ganache
  image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
  description: "Rich chocolate truffle cake for true chocolate lovers.",
},
{
  id: 14,
  name: "Fruit Overload Cake",
  category: "cake",
  // Photo Type: Cake topped with mixed seasonal fruits
  image:fruit,
  description: "Loaded with seasonal fruits and fresh cream.",
},
{
  id: 15,
  name: "Eggless Vanilla Cake",
  category: "cake",
  // Photo Type: Simple vanilla cake with minimal decoration
  image:EgglessVanillaCake,
  description: "Soft eggless vanilla cake perfect for all occasions.",
},

  
];

/* ================= COMPONENT ================= */
export default function Products() {
  const [filter, setFilter] = useState<"all" | Category>("all");

  const filteredProducts =
    filter === "all"
      ? products
      : products.filter((product) => product.category === filter);

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-3xl font-bold text-center mb-10">
        Our Bakery Products
      </h1>

      {/* ================= FILTER BUTTONS ================= */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        <button
          onClick={() => setFilter("all")}
          className={`px-5 py-2 rounded-full border ${
            filter === "all"
              ? "bg-amber-600 text-white"
              : "bg-white hover:bg-amber-100"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("cake")}
          className={`px-5 py-2 rounded-full border ${
            filter === "cake"
              ? "bg-amber-600 text-white"
              : "bg-white hover:bg-amber-100"
          }`}
        >
          Cakes 🍰
        </button>

        <button
          onClick={() => setFilter("cookie")}
          className={`px-5 py-2 rounded-full border ${
            filter === "cookie"
              ? "bg-amber-600 text-white"
              : "bg-white hover:bg-amber-100"
          }`}
        >
          Cookies 🍪
        </button>

        <button
          onClick={() => setFilter("special")}
          className={`px-5 py-2 rounded-full border ${
            filter === "special"
              ? "bg-amber-600 text-white"
              : "bg-white hover:bg-amber-100"
          }`}
        >
          Special ⭐
        </button>
      </div>

      {/* ================= PRODUCT GRID ================= */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden"
          >
            <img
              src={product.image}
              alt={product.name}
              className="h-56 w-full object-cover"
            />

            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold mb-2">
                {product.name}
              </h3>
              <p className="text-sm mb-4">{product.description}</p>

              {/* <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition">
                Add to Cart
              </button> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
