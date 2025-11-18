import React, { useEffect, useState } from "react";
import { db } from "../src/firebaseConfig";
// IMPORTANTE: Cambiamos a 'collection' y 'getDocs' para traer varios productos
import { collection, getDocs } from "firebase/firestore";

function Productos() {
  // Cambiamos el estado para manejar 'productos'
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProductos = async () => {
      try {
        console.log("Buscando productos...");
        
        // 1. Referencia a la colección "Productos" en Firebase
        const productosCollectionRef = collection(db, "Productos");
        
        // 2. Obtener todos los documentos de esa colección
        const querySnapshot = await getDocs(productosCollectionRef);

        // 3. Mapear los datos para crear un arreglo limpio
        const docs = querySnapshot.docs.map((doc) => ({
          id: doc.id, // Aquí tomamos el ID del producto
          ...doc.data(),
        }));

        console.log("Productos encontrados:", docs);
        setProductos(docs);

      } catch (err) {
        console.error("Error al obtener productos:", err);
        setError("Hubo un error cargando el catálogo.");
      } finally {
        setLoading(false);
      }
    };

    getProductos();
  }, []);

  if (loading) return <p className="text-center mt-5">Cargando catálogo...</p>;
  if (error) return <p className="text-center text-danger mt-5">Error: {error}</p>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Nuestros Productos</h1>
      
      {/* Contenedor de fila para la cuadrícula */}
      <div className="row row-cols-1 row-cols-md-3 g-4">
        
        {productos.map((producto) => (
          // Usamos el ID del producto como 'key'
          <div key={producto.id} className="col">
            <div className="card h-100 shadow-sm border-warning">
              
              {/* Imagen: Si el producto tiene campo 'imagen' úsala, si no, pon la del pan */}
              <img 
                src={producto.imagen ? producto.imagen : "./img/pan.jpg"} 
                className="card-img-top" 
                alt={producto.nombre}
                style={{ height: "200px", objectFit: "cover" }} 
              />
              
              <div className="card-body d-flex flex-column">
                {/* Nombre del producto */}
                <h5 className="card-title">{producto.nombre}</h5>
                
                {/* Precio formateado */}
                <p className="card-text fw-bold text-primary">
                  $ {producto.precio}
                </p>

                {/* Descripción */}
                <p className="card-text text-muted small flex-grow-1">
                  {producto.descripcion}
                </p>
                
                {/* Botón Agregar */}
                <button className="btn btn-warning w-100 mt-2">
                  Agregar
                </button>
              </div>
            </div>
          </div>
        ))}
        
      </div>
    </div>
  );
}

export default Productos;