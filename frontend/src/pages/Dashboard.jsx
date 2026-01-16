import { Link } from 'react-router-dom';

const StatCard = ({ title, value, colorClass }) => (
  <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${colorClass}`}>
    <h2 className="text-gray-500 text-sm font-medium uppercase">{title}</h2>
    <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
  </div>
);

const ActionButton = ({ children, primary, to, onClick }) => {
  const baseClass = "py-3 px-4 rounded transition text-center flex items-center justify-center";
  const colorClass = primary 
    ? "bg-primary text-white hover:bg-blue-700" 
    : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50";
  
  if (to) {
    return <Link to={to} className={`${baseClass} ${colorClass}`}>{children}</Link>;
  }
  
  return <button onClick={onClick} className={`${baseClass} ${colorClass}`}>{children}</button>;
};

const Dashboard = () => {
  const stats = [
    { title: 'Ventas Hoy', value: '$0', colorClass: 'border-success' },
    { title: 'Órdenes Activas', value: '0', colorClass: 'border-primary' },
    { title: 'Alertas Stock', value: '0', colorClass: 'border-accent' },
    { title: 'Clientes Nuevos', value: '0', colorClass: 'border-secondary' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-primary mb-6">ALTENOT Tech Lab Manager</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Acciones Rápidas</h3>
          <div className="grid grid-cols-2 gap-4">
            <ActionButton primary>Nueva Venta</ActionButton>
            <ActionButton primary>Ingresar Equipo</ActionButton>
            <ActionButton to="/inventario">Consultar Inventario</ActionButton>
            <ActionButton>Registrar Cliente</ActionButton>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-bold mb-4">Órdenes Recientes</h3>
          <p className="text-gray-500 italic">No hay órdenes recientes.</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
