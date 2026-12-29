export default function Footer() {
  return (
    <footer className="bg-gray-200 px-6 py-6 text-gray-900">
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex gap-6">
          <a href="#">About</a>
          <a href="#">Privacy</a>
          <a href="#">Contact</a>
        </div>

        <p>© 2026 Mood Canvas</p>

        <div className="flex gap-3">
          <div className="h-6 w-6 rounded-full bg-gray-500"></div>
          <div className="h-6 w-6 rounded-full bg-gray-500"></div>
          <div className="h-6 w-6 rounded-full bg-gray-500"></div>
        </div>
      </div>
    </footer>
  );
}