export const PRODUCT_CATEGORIES = [
  { value: 'ACCESORIOS', label: 'Accesorios', color: 'bg-blue-100 text-blue-800' },
  { value: 'REPUESTOS', label: 'Repuestos', color: 'bg-green-100 text-green-800' },
  { value: '3D', label: 'Impresión 3D', color: 'bg-purple-100 text-purple-800' },
  { value: 'MERCH', label: 'Personalización', color: 'bg-pink-100 text-pink-800' },
  { value: 'OTRO', label: 'Otro', color: 'bg-gray-100 text-gray-800' }
];

export const getCategoryColor = (category) => {
  const cat = PRODUCT_CATEGORIES.find(c => c.value === category);
  return cat?.color || 'bg-gray-100 text-gray-800';
};

export const getCategoryLabel = (category) => {
  const cat = PRODUCT_CATEGORIES.find(c => c.value === category);
  return cat?.label || category;
};
