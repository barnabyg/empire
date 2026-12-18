@echo off
setlocal
pushd "%~dp0" || exit /b 1

where npm.cmd >nul 2>&1 || (
    echo Install Node.js 24 with npm, then run this file again.
    goto failed
)

if not exist "node_modules\.bin\vite.cmd" (
    call npm.cmd ci || goto failed
)
call npm.cmd start || goto failed
popd
exit /b 0

:failed
popd
pause
exit /b 1
