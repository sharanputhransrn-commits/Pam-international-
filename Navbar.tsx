export function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow">
      <a href="/" className="font-bold text-xl">PAM International</a>
      <div className="space-x-6">
        <a href="/services" className="hover:underline">Services</a>
        <a href="/about" className="hover:underline">About</a>
        <a href="/contact" className="hover:underline">Contact</a>
      </div>
    </nav>
  );
}