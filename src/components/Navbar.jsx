export default function Navbar() {
  return (
    <nav className="flex flex-row items-start justify-between px-16 py-4 font-serif bg-gray-200 shrink-0">
      <h1 className="font-bold text-xl">Logo</h1>
      <ul className="space-x-6 text-lg text-gray-500">
        <a href="#" className="hover:text-gray-700 hover:scale-110 hover:underline hover:text-xl transition-all duration-100 ease-in-out">Projects</a>
        <a href="#" className="hover:text-gray-700 hover:scale-110 hover:underline hover:text-xl transition-all duration-100 ease-in-out">Contacts</a>
        <a href="#" className="hover:text-gray-700 hover:scale-110 hover:underline hover:text-xl transition-all duration-100 ease-in-out">Wives ?</a>
      </ul>
    </nav>
  );
}
