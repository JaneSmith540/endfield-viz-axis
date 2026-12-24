@echo off
setlocal
chcp 65001 >nul
pushd "%~dp0.." || exit /b 1
title 终末地排轴器

node.exe -e "process.exit(Number(process.versions.node.split('.')[0]) >= 24 ? 0 : 1)" >nul 2>&1
if errorlevel 1 goto node_missing
where npm.cmd >nul 2>&1 || goto node_missing
dotnet --version >nul 2>&1
if errorlevel 1 (
    echo 请先安装 .NET 10 SDK。
    goto failed
)

if not exist "node_modules\.bin\vite.cmd" (
    echo 正在安装前端依赖，请保持联网...
    call npm.cmd ci --no-fund --no-audit
    if errorlevel 1 goto failed
)

echo 正在构建并启动桌面版...
call npm.cmd run build
if errorlevel 1 goto failed
dotnet build desktop\Axis.slnx -c Release --nologo -v:q
if errorlevel 1 goto failed
start "" "desktop\Axis.Desktop\bin\Release\net10.0-windows\Axis.Desktop.exe"
if errorlevel 1 goto failed
popd
exit /b 0

:node_missing
echo 请先安装 Node.js 24 和 npm。
:failed
echo 启动失败，请查看上方提示。
popd
pause
exit /b 1
