export default function Footer() {
  return (
    <footer className="bg-white border-t border-peach px-6 py-4">
      <div className="flex items-center justify-between text-xs text-graphite/60">
        <p>&copy; {new Date().getFullYear()} SmartPark - Stock Inventory Management System (SIMS). All rights reserved.</p>
        <p>Powered by MERN Stack</p>
      </div>
    </footer>
  );
}
