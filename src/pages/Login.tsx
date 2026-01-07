const Login = () => {
  return (
    <div className="p-8 max-w-md mx-auto bg-white text-amber-900 rounded shadow mt-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
      <form className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Email"
          className="p-3 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-3 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <button className="bg-amber-500 text-white py-3 rounded hover:bg-amber-600 transition">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
