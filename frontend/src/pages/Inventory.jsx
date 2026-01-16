import { useState, useEffect } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductModal from '../components/ProductModal';
import { getCategoryColor } from '../constants/categories';

const ProductTable = ({ products, loading, onEdit, onDelete }) => {
  if (loading) {
    return (
      <tr>
        <td colSpan="6" className="px-6 py-4 text-center">Cargando...</td>
      </tr>
    );
  }

  if (products.length === 0) {
    return (
      <tr>
        <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No se encontraron productos.</td>
      </tr>
    );
  }

  return products.map((product) => (
    <tr key={product.id} className="hover:bg-gray-50">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.sku}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.nombre}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getCategoryColor(product.categoria)}`}>
          {product.categoria}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        ${product.precioVenta.toLocaleString()}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm">
        <span className={`font-bold ${product.stock <= product.stockMinimo ? 'text-red-600' : 'text-green-600'}`}>
          {product.stock}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button 
          onClick={() => onEdit(product)}
          className="text-indigo-600 hover:text-indigo-900 mr-4"
        >
          Editar
        </button>
        <button 
          onClick={() => onDelete(product.id)}
          className="text-red-600 hover:text-red-900"
        >
          Eliminar
        </button>
      </td>
    </tr>
  ));
};

const Inventory = () => {
  const { products, loading, error, fetchProducts, handleDelete, handleSave } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const openModal = (product = null) => {
    setCurrentProduct(product);
    setIsModalOpen(true);
  };

  const onSave = async (productData) => {
    const success = await handleSave(productData, currentProduct);
    if (success) setIsModalOpen(false);
  };

  const filteredProducts = products.filter(p => 
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-secondary">Inventario</h1>
        <button 
          onClick={() => openModal()}
          className="bg-success text-white px-4 py-2 rounded hover:bg-green-600 transition flex items-center"
        >
          + Nuevo Producto
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar por nombre o SKU..."
          className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-primary focus:border-primary"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Producto</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio Venta</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <ProductTable 
                products={filteredProducts} 
                loading={loading}
                onEdit={openModal}
                onDelete={handleDelete}
              />
            </tbody>
          </table>
        </div>
      </div>

      <ProductModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={onSave}
        productToEdit={currentProduct}
      />
    </div>
  );
};

export default Inventory;
