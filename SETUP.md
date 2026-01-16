# ALTENOT Tech Lab - Setup y Deploy

## Comandos para subir a GitHub

```powershell
# Navega a la carpeta del proyecto
cd "c:\Users\juand\OneDrive\Escritorio\ALTENOT Tech Lab\AltenotTechLabManager"

# Inicializa el repositorio Git (si no existe)
git init

# Agrega todos los archivos
git add .

# Haz el primer commit
git commit -m "feat: initial commit - ALTENOT Tech Lab Manager MVP

- Implemented inventory management system
- Created professional dashboard with metrics
- Added product CRUD operations with Firebase
- Integrated React + Vite + Tailwind CSS
- Built scalable backend with Fastify
- Custom hooks for state management
- Responsive UI with modern design
"

# Cambia la rama principal a 'main'
git branch -M main

# Conecta con el repositorio remoto de GitHub
git remote add origin https://github.com/juandiegoarchila/ALTENOT-Tech-Lab.git

# Sube el código al repositorio
git push -u origin main
```

## Si ya tienes Git inicializado y necesitas actualizar:

```powershell
# Agrega cambios
git add .

# Commit con mensaje descriptivo
git commit -m "refactor: optimize code for production readiness"

# Push al repositorio
git push
```

## Verificar estado de Git:

```powershell
# Ver estado de archivos
git status

# Ver historial de commits
git log --oneline

# Ver archivos trackeados
git ls-files
```

## Instalación y Ejecución Local

### Frontend
```powershell
cd frontend
npm install
npm run dev
```

### Backend
```powershell
cd backend
npm install
npm run dev
```

## Configuración Firebase

1. Copia `.env.example` a `.env`
2. Completa con tus credenciales de Firebase
3. Reinicia el servidor de desarrollo

## Deploy

### Frontend (Vercel)
```powershell
cd frontend
npm run build
# Conecta con Vercel CLI o importa desde GitHub
```

### Backend (Railway/Render)
- Conecta el repositorio
- Configura variables de entorno
- Deploy automático desde main branch
