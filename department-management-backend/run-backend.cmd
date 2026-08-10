@echo off
setlocal enabledelayedexpansion

echo ===================================================
echo   Starting Department Management Spring Boot Backend
echo ===================================================

where mvn >nul 2>nul
if %errorlevel% equ 0 (
    echo Using system installed Maven...
    mvn spring-boot:run
    goto end
)

set MAVEN_DIR=%~dp0.maven\apache-maven-3.9.6
set MAVEN_BIN=%MAVEN_DIR%\bin\mvn.cmd

if not exist "%MAVEN_BIN%" (
    echo System Maven not found. Downloading Portable Apache Maven...
    mkdir "%~dp0.maven" 2>nul
    powershell -Command "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object Net.WebClient).DownloadFile('https://archive.apache.org/dist/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.zip', '%~dp0.maven\maven.zip')"
    
    echo Extracting Portable Maven...
    powershell -Command "Expand-Archive -Path '%~dp0.maven\maven.zip' -DestinationPath '%~dp0.maven' -Force"
    del "%~dp0.maven\maven.zip" 2>nul
)

echo Running Spring Boot via Portable Maven...
call "%MAVEN_BIN%" spring-boot:run

:end
