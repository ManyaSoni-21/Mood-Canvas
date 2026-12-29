import Link from "next/link";
export default function Navbar() {
    return(
        <nav className="flex items-center justify-between bg-gray-200 px-6 py-4 text-gray-900">
            <Link href="/" className="text-2xl font-bold">
                Mood Canvas
            </Link>
            <div className="flex items-center gap-6">
                <div className="hidden gap-6 md:flex">
                    <Link href="/">Home</Link>
                    <Link href="/journal">Journal</Link>
                    <Link href="/dashboard">Dashboard</Link>
                    <Link href="/login">Login</Link>
                </div>
                <span className="text-2xl md:hidden">☰</span>
                <div className="h-8 w-8 rounded-full bg-gray-500"></div>
            </div>
        </nav>
    );
}