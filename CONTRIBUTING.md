# Contribución a ALTENOT Tech Lab Manager

Gracias por tu interés en contribuir a este proyecto.

## Proceso de Desarrollo

### 1. Fork y Clone
```bash
git clone https://github.com/tuusuario/ALTENOT-Tech-Lab.git
cd ALTENOT-Tech-Lab
```

### 2. Instalación de Dependencias

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd backend
npm install
```

### 3. Configuración
Copia `.env.example` a `.env` y configura las variables necesarias.

### 4. Ejecutar en Desarrollo

#### Frontend
```bash
cd frontend
npm run dev
```

#### Backend
```bash
cd backend
npm run dev
```

## Estándares de Código

### JavaScript/React
- Usar componentes funcionales y hooks
- Seguir principios SOLID
- Extraer lógica a custom hooks cuando sea apropiado
- Componentes reutilizables y atómicos

### Commits
Usar conventional commits:
- `feat:` nuevas características
- `fix:` corrección de bugs
- `docs:` cambios en documentación
- `refactor:` refactorización de código
- `test:` añadir o modificar tests

### Pull Requests
1. Crear una rama con nombre descriptivo
2. Hacer commits atómicos y claros
3. Actualizar documentación si es necesario
4. Asegurar que el código pase linting
5. Crear PR con descripción clara del cambio

## Estructura del Proyecto

```
AltenotTechLabManager/
├── frontend/          # Aplicación React
│   ├── src/
│   │   ├── components/   # Componentes reutilizables
│   │   ├── pages/        # Páginas/Vistas
│   │   ├── hooks/        # Custom hooks
│   │   ├── services/     # Servicios API
│   │   ├── constants/    # Constantes globales
│   │   └── firebase.js   # Configuración Firebase
│   └── package.json
├── backend/           # API Fastify
│   ├── src/
│   │   └── index.js
│   └── package.json
└── README.md
```

## Preguntas

Si tienes dudas, abre un issue en GitHub.
