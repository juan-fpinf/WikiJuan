---
title: Introducción a HTML
description: Fundamentos, estructura y elementos semánticos de los documentos HTML.
sidebar:
  label: 1. Introducción a HTML
  order: 1
---

## 1. ¿Qué es HTML?

**HTML** (*HyperText Markup Language*, lenguaje de marcado de hipertexto) es el lenguaje estándar utilizado para estructurar el contenido de las páginas web. Mediante elementos y atributos, permite identificar títulos, párrafos, enlaces, imágenes, listas, formularios y otras partes de un documento.

HTML es un **lenguaje de marcado**, no un lenguaje de programación: describe qué contenido hay y qué significado tiene, pero no expresa por sí solo algoritmos, bucles o decisiones generales. Para añadir estilos se utiliza normalmente CSS, y para programar interacciones se utiliza JavaScript.

## 2. Elementos, etiquetas y atributos

Un elemento HTML suele escribirse con una etiqueta de apertura, contenido y una etiqueta de cierre:

```html
<p>Este es un párrafo.</p>
```

`<p>` es la etiqueta de apertura, `</p>` es la de cierre y el conjunto forma el elemento de párrafo. Algunos elementos no contienen otros elementos ni texto; por ejemplo, `img` y `meta` son elementos vacíos y no llevan etiqueta de cierre en HTML.

Los **atributos** aportan información adicional y se escriben en la etiqueta de apertura:

```html
<a href="https://example.com">Visitar el sitio</a>
```

En este caso, `href` indica el destino del enlace. Algunos atributos, como `alt` en una imagen, aportan información importante para la accesibilidad.

## 3. Estructura básica de un documento

Un documento HTML contiene una declaración de tipo de documento, un elemento raíz `<html>` y las secciones `<head>` y `<body>`:

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mi primera página</title>
  </head>
  <body>
    <header>
      <h1>Bienvenidos</h1>
    </header>
    <main>
      <p>Esta es una página escrita con HTML.</p>
      <a href="https://example.com">Más información</a>
      <img src="logo.png" alt="Logotipo del sitio">
    </main>
  </body>
</html>
```

- `<!doctype html>` indica que el documento utiliza HTML moderno.
- `<html lang="es">` contiene el documento y declara que su idioma principal es el español.
- `<head>` contiene metadatos y el título de la página, que aparece en la pestaña del navegador.
- `<body>` contiene el contenido que se muestra en la página.
- `<header>` y `<main>` identifican partes semánticas del contenido.

## 4. Elementos habituales

| Elemento | Función |
| :--- | :--- |
| `<h1>`–`<h6>` | Representar encabezados de distintos niveles. |
| `<p>` | Representar un párrafo. |
| `<a>` | Crear un enlace; normalmente se indica su destino con `href`. |
| `<img>` | Insertar una imagen; el atributo `alt` proporciona una alternativa textual. |
| `<ul>`, `<ol>` y `<li>` | Crear listas sin ordenar, ordenadas y sus elementos. |
| `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>` | Organizar semánticamente las regiones de una página. |
| `<form>`, `<label>` e `<input>` | Construir formularios para recoger datos. |

Es preferible elegir los elementos por su significado y función, no solo por su apariencia. Por ejemplo, los encabezados deben reflejar la jerarquía del contenido, no utilizarse únicamente para cambiar el tamaño de letra.

## 5. Buenas prácticas

- Anidar los elementos correctamente y seguir la estructura del documento.
- Usar nombres de elementos en minúsculas y escribir los valores de atributos entre comillas.
- Proporcionar texto alternativo útil en las imágenes informativas; si una imagen es decorativa, usar `alt=""`.
- Asociar etiquetas descriptivas a los controles de los formularios.
- Utilizar encabezados en un orden que represente la jerarquía del contenido.
- Validar el documento y comprobarlo en un navegador y con distintas tecnologías de asistencia.

Los navegadores pueden mostrar documentos que contienen ciertos errores, pero esa tolerancia no garantiza que se interpreten igual en todos los contextos. Un HTML bien estructurado facilita el mantenimiento, la accesibilidad y la interoperabilidad.

## 6. HTML, CSS y JavaScript

Estas tecnologías suelen colaborar en una página web:

- **HTML** define la estructura y el significado del contenido.
- **CSS** define su presentación visual, como los colores, las fuentes y la distribución.
- **JavaScript** permite programar comportamientos, como validar formularios o responder a acciones de la persona usuaria.

Separar estas funciones hace que el contenido sea más fácil de mantener y permite modificar la presentación o el comportamiento sin tener que rehacer toda la estructura.