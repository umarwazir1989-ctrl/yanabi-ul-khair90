export default function TopBar() {
  return (
    <div className="bg-green-900 text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-2 text-sm">

        <div className="flex items-center gap-4">
          <button className="hover:text-yellow-300">
            اردو
          </button>

          <span>|</span>

          <button className="hover:text-yellow-300">
            English
          </button>

          <span>|</span>

          <button className="hover:text-yellow-300">
            العربية
          </button>
        </div>

        <div className="flex items-center gap-4">

          <button className="hover:text-yellow-300">
            Login
          </button>

          <button className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-1 rounded">
            Register
          </button>

        </div>

      </div>
    </div>
  );
}