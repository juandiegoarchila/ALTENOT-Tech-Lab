import { useState, useEffect } from 'react';
import { PRODUCT_CATEGORIES } from '../constants/categories';

const initialFormState = {
  sku: '',
  nombre: '',
  categoria: 'ACCESORIOS',
  precioCompra: '',
  precioVenta: '',
  stock: '',
  stockMinimo: '5',
  ubicacion: ''
};

const FormField = ({ label, name, type = "text", value, onChange, required = false, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
      required={required}
      {...props}
    />
  </div>
);

const SelectField = ({ label, name, value, onChange, options }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
      ))}
    </select>
  </div>
);

const ProductModal = ({ isOpen, onClose, onSave, productToEdit }) => {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    setFormData(productToEdit || initialFormState);
  }, [productToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      ...formData,
      precioCompra: Number(formData.precioCompra),
      precioVenta: Number(formData.precioVenta),
      stock: Number(formData.stock),
      stockMinimo: Number(formData.stockMinimo)
    };
    onSave(productData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4 text-secondary">
          {productToEdit ? 'Editar Producto' : 'Nuevo Producto'}
        </h2>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField 
            label="SKU / Código" 
            name="sku" 
            value={formData.sku} 
            onChange={handleChange} 
            required 
          />

          <div className="md:col-span-2">
            <FormField 
              label="Nombre del Producto" 
              name="nombre" 
              value={formData.nombre} 
              onChange={handleChange} 
              required 
            />
          </div>

          <SelectField 
            label="Categoría" 
            name="categoria" 
            value={formData.categoria} 
            onChange={handleChange}
            options={PRODUCT_CATEGORIES}
          />

          <FormField 
            label="Ubicación Física" 
            name="ubicacion" 
            value={formData.ubicacion} 
            onChange={handleChange}
            placeholder="Ej: Estante A1"
          />

          <FormField 
            label="Precio Compra ($)" 
            name="precioCompra" 
            type="number"
            value={formData.precioCompra} 
            onChange={handleChange} 
            required
            min="0"
          />

          <FormField 
            label="Precio Venta ($)" 
            name="precioVenta" 
            type="number"
            value={formData.precioVenta} 
            onChange={handleChange} 
            required
            min="0"
          />

          <FormField 
            label="Stock Actual" 
            name="stock" 
            type="number"
            value={formData.stock} 
            onChange={handleChange} 
            required
            min="0"
          />

          <FormField 
            label="Stock Mínimo (Alerta)" 
            name="stockMinimo" 
            type="number"
            value={formData.stockMinimo} 
            onChange={handleChange} 
            required
            min="0"
          />

          <div className="md:col-span-2 flex justify-end space-x-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Guardar Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-4 text-secondary">
          {productToEdit ? 'Editar Producto' : 'Nuevo Producto'}
        </h2>
        
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* SKU */}
          <div>
            <label className="block text-sm font-medium text-gray-700">SKU / Código</label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              required
            />
          </div>

          {/* Nombre */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Nombre del Producto</label>
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              required
            />
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Categoría</label>
            <select
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
            >
              <option value="ACCESORIOS">Accesorios</option>
              <option value="REPUESTOS">Repuestos</option>
              <option value="3D">Impresión 3D</option>
              <option value="MERCH">Personalización</option>
              <option value="OTRO">Otro</option>
            </select>
          </div>

          {/* Ubicación */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Ubicación Física</label>
            <input
              type="text"
              name="ubicacion"
              value={formData.ubicacion}
              onChange={handleChange}
              placeholder="Ej: Estante A1"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
            />
          </div>

          {/* Precios */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Precio Compra ($)</label>
            <input
              type="number"
              name="precioCompra"
              value={formData.precioCompra}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Precio Venta ($)</label>
            <input
              type="number"
              name="precioVenta"
              value={formData.precioVenta}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              required
              min="0"
            />
          </div>

          {/* Stock */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Stock Actual</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              required
              min="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Stock Mínimo (Alerta)</label>
            <input
              type="number"
              name="stockMinimo"
              value={formData.stockMinimo}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-primary focus:border-primary"
              required
              min="0"
            />
          </div>

          {/* Botones */}
          <div className="md:col-span-2 flex justify-end space-x-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Guardar Producto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
