
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between">
        <Link href="/" className="text-xl font-bold">
          Master Website
        </Link>
        <ul className="flex space-x-4">
          <li>
            <Link href="/ai-models">AI Models</Link>
          </li>
          <li>
            <Link href="/stock-data">Stock Data</Link>
          </li>
          <li>
            <Link href="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link href="/payment">Payment</Link>
          </li>
          <li>
            <Link href="/login">Login</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
