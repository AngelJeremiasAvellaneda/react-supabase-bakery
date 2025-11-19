import Catalog from "./components/Catalog";

function App() {
  return (
    <div className="text-gray-800">
      {/* Encabezado */}
      <header className="bg-pink-100/90 backdrop-blur-md sticky top-0 z-50 shadow-md">
        <div className="container mx-auto flex justify-between items-center p-6">
          <img src="/logo.png" alt="" className="w-16 h-16"/>
          <h1 className="text-3xl font-extrabold tracking-tight text-rose-600">
            Pastelería y Panadería
          </h1>
          <nav>
            <a
              href="#catalog"
              className="px-4 py-2 rounded-md bg-yellow-300 hover:bg-yellow-200 transition-colors duration-300 font-medium"
            >
              Catálogo
            </a>
          </nav>
        </div>
      </header>

      {/* Catálogo */}
      <main id="catalog" className="mt-10">
        <Catalog />
      </main>

      {/* Pie de página */}
      <footer className="bg-amber-100 text-gray-700 p-6 mt-16">
        <div className="container mx-auto text-center text-sm">
          <p>© 2025 Pastelería y Panadería. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
