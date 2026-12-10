---
title: Instalación y configuración de GitHub
description: Cómo acceder a GitHub y preparar Git o GitHub Desktop en tu equipo.
sidebar:
  label: 1. Instalación de GitHub
  order: 1
---

## Antes de empezar: GitHub y Git son diferentes

**GitHub es un servicio en línea**, por lo que no se instala para usarlo desde el navegador. Puedes [crear una cuenta en GitHub](https://github.com/signup) y acceder a tus repositorios desde [github.com](https://github.com/).

Para trabajar con repositorios en tu equipo necesitas **Git**, el sistema de control de versiones que utiliza GitHub. Puedes usar Git desde la terminal o instalar **GitHub Desktop**, una aplicación gráfica oficial para Windows y macOS. GitHub Desktop no tiene una versión oficial para Linux; en Linux puedes utilizar Git desde la terminal.

## Opción 1: instalar GitHub Desktop

1. Descarga la aplicación desde [desktop.github.com](https://desktop.github.com/).
2. **En Windows:** abre el instalador descargado y sigue las instrucciones.
3. **En macOS:** abre el archivo descargado y mueve GitHub Desktop a la carpeta **Aplicaciones**.
4. Inicia GitHub Desktop y selecciona la opción para iniciar sesión en GitHub.com.
5. Autoriza el acceso cuando se abra el navegador y vuelve a la aplicación.

Una vez iniciada la sesión, puedes clonar un repositorio existente o crear uno nuevo. Los cambios locales no se publican automáticamente: debes confirmarlos (*commit*) y luego enviarlos a GitHub (*push* o **Publish repository**).

## Opción 2: instalar Git

Descarga Git desde su [sitio oficial](https://git-scm.com/downloads) y selecciona tu sistema operativo:

- **Windows:** descarga Git for Windows y ejecuta el instalador. Para comenzar, puedes conservar las opciones predeterminadas.
- **macOS:** instala Git desde el paquete disponible en el sitio oficial. Si macOS ofrece instalar las herramientas de línea de comandos de Xcode al ejecutar Git, sigue las indicaciones del sistema.
- **Linux:** instala Git con el gestor de paquetes de tu distribución. Consulta la documentación de esta para elegir el paquete y el comando adecuados.

Abre una terminal y comprueba que la instalación se completó:

```text
git --version
```

La terminal debe mostrar la versión instalada de Git.

## Configurar el nombre y el correo

Antes de crear tu primer *commit*, configura el nombre y el correo que Git guardará como autor de tus cambios. Sustituye los valores de ejemplo por los que quieras utilizar:

```text
git config --global user.name "Tu nombre"
git config --global user.email "tu-correo@example.com"
```

El correo debe estar asociado a tu cuenta de GitHub para que los *commits* se vinculen a ella. Si prefieres no mostrar tu correo personal en los cambios públicos, puedes configurar la dirección `noreply` que GitHub proporciona en los ajustes de tu cuenta.

Puedes comprobar los valores guardados con:

```text
git config --global --list
```

## Empezar a trabajar

Para continuar, inicia sesión en GitHub Desktop o usa Git desde una terminal. Puedes clonar un repositorio para obtener una copia local, editar sus archivos y guardar los cambios con Git. Después, utiliza **push** para enviar los cambios a GitHub y compartirlos.

Consulta la [documentación oficial de GitHub Desktop](https://docs.github.com/en/desktop) o la [guía de Git en GitHub](https://docs.github.com/en/get-started/using-git/about-git) si necesitas más información.