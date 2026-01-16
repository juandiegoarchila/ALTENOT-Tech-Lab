import { useState, useCallback } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/inventoryService';

const DEMO_PRODUCTS = [
  { 
    id: 'demo-1', 
    sku: 'DEMO-001', 
    nombre: 'Cargador USB-C (Demo)', 
    categoria: 'ACCESORIOS', 
    precioVenta: 35000, 
    stock: 10, 
    stockMinimo: 5 
  },
  { 
    id: 'demo-2', 
    sku: 'DEMO-002', 
    nombre: 'Vidrio Templado (Demo)', 
    categoria: 'ACCESORIOS', 
    precioVenta: 15000, 
    stock: 3, 
    stockMinimo: 5 
  }
];

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProducts();
      setProducts(data);
      setError(null);
    } catch (err) {
      setError("Error de conexión. Mostrando datos de demostración.");
      setProducts(DEMO_PRODUCTS);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDelete = useCallback(async (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return false;
    
    try {
      await deleteProduct(id);
      await fetchProducts();
      return true;
    } catch (err) {
      alert("Error al eliminar producto");
      return false;
    }
  }, [fetchProducts]);

  const handleSave = useCallback(async (productData, currentProduct) => {
    try {
      if (currentProduct) {
        await updateProduct(currentProduct.id, productData);
      } else {
        await addProduct(productData);
      }
      await fetchProducts();
      return true;
    } catch (err) {
      alert("Error al guardar producto");
      return false;
    }
  }, [fetchProducts]);

  return { 
    products, 
    loading, 
    error, 
    fetchProducts, 
    handleDelete, 
    handleSave 
  };
};
