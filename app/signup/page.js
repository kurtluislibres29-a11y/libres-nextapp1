export default function Signup() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Sign Up</h2>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Name" className="border p-3 rounded focus:ring-2 focus:ring-orange-500" required />
          <input type="email" placeholder="Email" className="border p-3 rounded focus:ring-2 focus:ring-orange-500" required />
          <input type="password" placeholder="Password" className="border p-3 rounded focus:ring-2 focus:ring-orange-500" required />
          <button type="submit" className="bg-orange-500 text-white py-2 rounded hover:bg-orange-600">Sign Up</button>
        </form>
      </div>
    </div>
  );
}
