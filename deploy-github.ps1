# ========================================
# SCRIPT DE DESPLIEGUE A GITHUB
# ALTENOT Tech Lab Manager
# ========================================

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "   ALTENOT Tech Lab - Git Deploy" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

$projectPath = "c:\Users\juand\OneDrive\Escritorio\ALTENOT Tech Lab\AltenotTechLabManager"
cd $projectPath

Write-Host "[1/6] Verificando estado del repositorio..." -ForegroundColor Yellow

if (-not (Test-Path ".git")) {
    Write-Host "Inicializando repositorio Git..." -ForegroundColor Green
    git init
} else {
    Write-Host "Repositorio Git ya existe" -ForegroundColor Green
}

Write-Host ""
Write-Host "[2/6] Agregando archivos..." -ForegroundColor Yellow
git add .

Write-Host ""
Write-Host "[3/6] Creando commit..." -ForegroundColor Yellow
git commit -m "feat: professional codebase ready for production

- Refactored components for better maintainability
- Implemented custom hooks (useProducts)
- Extracted constants to separate files
- Optimized Firebase integration with env variables
- Enhanced backend with proper logging and error handling
- Added comprehensive documentation (README, CONTRIBUTING, SETUP)
- Removed unnecessary comments and improved code structure
- Professional package.json configurations
- Ready for recruiter review and production deployment
"

Write-Host ""
Write-Host "[4/6] Configurando branch principal..." -ForegroundColor Yellow
git branch -M main

Write-Host ""
Write-Host "[5/6] Conectando con GitHub..." -ForegroundColor Yellow

$remote = git remote
if ($remote -notcontains "origin") {
    git remote add origin https://github.com/juandiegoarchila/ALTENOT-Tech-Lab.git
    Write-Host "Remote 'origin' agregado" -ForegroundColor Green
} else {
    Write-Host "Remote 'origin' ya existe" -ForegroundColor Green
}

Write-Host ""
Write-Host "[6/6] Subiendo código a GitHub..." -ForegroundColor Yellow

try {
    git push -u origin main --force
    Write-Host ""
    Write-Host "===================================" -ForegroundColor Green
    Write-Host "   ✓ DEPLOY EXITOSO" -ForegroundColor Green
    Write-Host "===================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Tu repositorio está en:" -ForegroundColor Cyan
    Write-Host "https://github.com/juandiegoarchila/ALTENOT-Tech-Lab" -ForegroundColor White
    Write-Host ""
} catch {
    Write-Host ""
    Write-Host "===================================" -ForegroundColor Red
    Write-Host "   ✗ ERROR EN EL PUSH" -ForegroundColor Red
    Write-Host "===================================" -ForegroundColor Red
    Write-Host ""
    Write-Host "Intenta manualmente:" -ForegroundColor Yellow
    Write-Host "git push -u origin main --force" -ForegroundColor White
    Write-Host ""
}

Write-Host "Presiona cualquier tecla para salir..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
