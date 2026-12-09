---
title: Instalación de Visual Studio Code
description: Guía para descargar e instalar Visual Studio Code en Windows, macOS o Linux.
sidebar:
  label: 1. Instalación de VS Code
  order: 1
---

## Descargar VS Code

Descarga el instalador únicamente desde el [sitio oficial de Visual Studio Code](https://code.visualstudio.com/Download). La página detecta normalmente tu sistema operativo; si no lo hace, selecciona Windows, macOS o Linux y la arquitectura adecuada para tu equipo.

## Instalación en Windows

1. Descarga el **instalador de usuario** para Windows. Es la opción recomendada para la mayoría de las personas y normalmente no requiere permisos de administrador.
2. Abre el archivo `.exe` descargado.
3. Acepta el acuerdo de licencia y sigue las instrucciones del asistente.
4. Puedes dejar las opciones predeterminadas. Si aparecen, las opciones para agregar VS Code al `PATH` y añadir acciones al menú contextual facilitan abrirlo desde la terminal o desde el Explorador de archivos.
5. Al terminar, inicia Visual Studio Code desde el menú Inicio.

## Instalación en macOS

1. Descarga la versión para macOS desde la [página oficial de descargas](https://code.visualstudio.com/Download).
2. Abre el archivo descargado y, si viene comprimido, descomprímelo.
3. Arrastra **Visual Studio Code.app** a la carpeta **Aplicaciones**.
4. Abre VS Code desde Aplicaciones. Si macOS solicita confirmación porque la aplicación se descargó de Internet, comprueba que la descargaste del sitio oficial antes de autorizar su apertura.

## Instalación en Linux

1. En la [página oficial de descargas](https://code.visualstudio.com/Download), elige el paquete compatible con tu distribución y arquitectura. Hay paquetes `.deb` para distribuciones basadas en Debian y Ubuntu y `.rpm` para las basadas en Fedora o Red Hat.
2. Abre el paquete descargado con el instalador de aplicaciones de tu distribución y sigue sus indicaciones. También puedes instalarlo con el gestor de paquetes que utilices habitualmente.
3. Inicia Visual Studio Code desde el menú de aplicaciones.

Consulta la [guía oficial de instalación en Linux](https://code.visualstudio.com/docs/setup/linux) si necesitas instrucciones específicas para tu distribución.

## Comprobar la instalación

Abre VS Code y comprueba que aparece la ventana de bienvenida. También puedes consultar la versión desde el menú **Ayuda > Acerca de** (en macOS, **Visual Studio Code > Acerca de Visual Studio Code**).

En Windows, macOS y Linux también puedes comprobarla desde una terminal con:

```text
code --version
```

Este comando está disponible si el instalador agregó VS Code al `PATH` o si configuraste ese acceso. Si la terminal indica que no reconoce `code`, VS Code puede estar instalado correctamente; abre la aplicación desde el menú del sistema o consulta la guía oficial de instalación para configurar el comando.

## Primeros pasos

Al iniciar VS Code, selecciona **Abrir carpeta** para abrir una carpeta de trabajo. Los archivos de un proyecto se mostrarán en el explorador lateral. Abre únicamente carpetas de confianza: VS Code puede ejecutar tareas y herramientas del proyecto cuando se habilita su confianza.

Para obtener más información, consulta la [documentación oficial de configuración](https://code.visualstudio.com/docs/setup/setup-overview).