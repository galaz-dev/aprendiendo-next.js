import { getConnection } from '../lib/db';

export default async function Home() {
  // 1. Nos conectamos a la base de datos
  const db = await getConnection();
  
  // 2. Pedimos todos los productos
  const [productos] = await db.execute('SELECT * FROM productos');

  return (
    <main className="p-10 font-sans">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Mi Tienda Web</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productos.map((producto) => (
          <div key={producto.id} className="border border-gray-200 p-6 rounded-lg shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-semibold mb-2">{producto.nombre}</h2>
            <p className="text-gray-600 mb-4">{producto.descripcion}</p>
            <p className="text-2xl font-bold text-blue-600">${producto.precio}</p>
          </div>
        ))}
      </div>
    </main>
  );
}