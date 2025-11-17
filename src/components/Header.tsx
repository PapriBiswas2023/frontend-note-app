export default function Header() {
  return (
    <header className="p-4 bg-blue-600 text-white flex justify-between items-center">
      <h1 className="text-2xl font-semibold">AI Notes</h1>
      <button className="bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-100 transition">
        Sync with AI
      </button>
    </header>
  );
}
