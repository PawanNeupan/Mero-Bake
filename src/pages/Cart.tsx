const Cart = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">Your Cart</h1>
      <p className="mb-6 text-lg">Review your selected products and baking experiences before checkout.</p>

      <div className="space-y-4">
        {/* Example cart item */}
        <div className="flex justify-between bg-white text-amber-900 p-4 rounded shadow">
          <div>
            <h2 className="font-semibold">Chocolate Cake</h2>
            <p>Quantity: 1</p>
          </div>
          <p className="font-semibold">Rs. 1200</p>
        </div>

        <div className="flex justify-between bg-white text-amber-900 p-4 rounded shadow">
          <div>
            <h2 className="font-semibold">Couples Baking Experience</h2>
            <p>Quantity: 2</p>
          </div>
          <p className="font-semibold">Rs. 2000</p>
        </div>

        <div className="text-right mt-4 font-bold text-xl">
          Total: Rs. 3200
        </div>

        <button className="mt-4 bg-amber-500 text-white py-3 px-6 rounded hover:bg-amber-600 transition">
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
