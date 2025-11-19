import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase/supabase";


export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("productos")
        .select("*")
        .order("fechacreacion", { ascending: false });

      if (error) {
        console.error("Error al obtener productos:", error.message);
      } else {
        setProducts(data);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <p className="text-center text-gray-500 mt-10">Cargando productos...</p>
    );
  }

  // Agrupar productos por categoría
  const groupedProducts = products.reduce((acc, product) => {
    const cat = product.categoria || "Sin categoría";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(product);
    return acc;
  }, {});

  return (
    <div className="container mx-auto my-10 px-4">
      <h2 className="text-3xl font-bold mb-8 text-rose-600 text-center">
        Catálogo de Productos
      </h2>

      {Object.keys(groupedProducts).map((category) => (
        <div key={category} className="mb-12">
          <h3 className="text-2xl font-semibold text-rose-500 mb-6">
            {category}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {groupedProducts[category].map((product) => (
              <div
                key={product.idproducto}
                className="group bg-pink-50 rounded-2xl shadow-lg overflow-hidden flex flex-col hover:scale-105 transition hover:contrast-125"
              >
                <img
                  src={product.urlimagen}
                  alt={product.nombre}
                  className="w-full h-52 object-cover group-hover:-rotate-3 transition-transform"
                />
                <div className="p-6 flex flex-col flex-grow">
                  <h4 className="text-xl font-semibold text-rose-700 mb-2">
                    {product.nombre}
                  </h4>
                  <p className="text-gray-700 text-sm mb-2 flex-grow">
                    {product.descripcion}
                  </p>
                  <span className="text-sm font-medium text-pink-800 bg-pink-200 w-fit px-3 py-1 rounded-full mb-2">
                    {product.categoria}
                  </span>
                  <p className="text-xs text-gray-500 mb-3">
                    Creado el{" "}
                    {new Date(product.fechaCreacion).toLocaleDateString(
                      "es-PE"
                    )}
                  </p>
                  <button className="bg-yellow-300 hover:bg-yellow-200 transition-colors px-4 py-2 rounded-md font-medium shadow mt-auto">
                    Agregar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
