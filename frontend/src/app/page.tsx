export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-6">
        Music AI Platform
      </h1>

      <p className="text-zinc-400 mb-10">
        Transform music into new experiences
      </p>

      <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
        Upload Song
      </button>
    </main>
  );
}