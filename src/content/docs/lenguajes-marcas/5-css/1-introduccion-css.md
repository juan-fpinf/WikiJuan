---
title: Introducción a CSS
description: Sintaxis, selectores y propiedades fundamentales de las hojas de estilo en cascada.
sidebar:
  label: 1. Introducción a CSS
  order: 1
---

## 1. ¿Qué es CSS?

**CSS** (*Cascading Style Sheets*, hojas de estilo en cascada) es el lenguaje utilizado principalmente para definir la presentación visual de documentos HTML. Con CSS se pueden establecer colores, tipografías, espacios, bordes y la distribución de los elementos.

HTML describe la estructura y el significado del contenido; CSS controla su apariencia. Esta separación permite modificar el diseño sin tener que cambiar la estructura del documento. CSS es un lenguaje de hojas de estilo: no es un lenguaje de marcado ni un lenguaje de programación general.

## 2. Sintaxis de una regla CSS

Una regla CSS contiene un **selector** y un bloque de declaraciones. Cada declaración indica una propiedad y su valor:

```css
h1 {
  color: #1e4e79;
  font-size: 2rem;
}
```

En este ejemplo, `h1` es el selector. Las propiedades `color` y `font-size` definen el color y el tamaño del texto de los encabezados `<h1>`.

## 3. Selectores básicos

Los selectores indican a qué elementos se aplican las reglas:

| Selector | Selecciona | Ejemplo |
| :--- | :--- | :--- |
| `p` | Todos los elementos del tipo indicado. | `p` selecciona los párrafos. |
| `.aviso` | Los elementos que tengan esa clase. | `<p class="aviso">Importante</p>`. |
| `#principal` | El elemento con ese identificador. | `<main id="principal">...</main>`. |
| `.menu a` | Los enlaces que están dentro de un elemento con esa clase. | `<nav class="menu"><a href="/">Inicio</a></nav>`. |

Las clases se pueden reutilizar en varios elementos. Un `id` identifica normalmente un elemento concreto de la página.

## 4. Incluir CSS en un documento HTML

La opción recomendada para la mayoría de los sitios es guardar los estilos en un archivo `.css` y enlazarlo desde el `<head>`:

```html
<head>
  <meta charset="utf-8">
  <title>Ejemplo de CSS</title>
  <link rel="stylesheet" href="estilos.css">
</head>
```

También se puede escribir CSS dentro de un elemento `<style>` en el documento o mediante el atributo `style` de un elemento. Los estilos en línea pueden ser útiles en casos puntuales, pero separarlos en un archivo suele facilitar su reutilización y mantenimiento.

## 5. Ejemplo

Este HTML usa una clase para identificar un mensaje destacado:

```html
<main>
  <h1>Mi página</h1>
  <p class="aviso">Consulta el horario antes de venir.</p>
</main>
```

La hoja `estilos.css` podría contener:

```css
body {
  color: #222;
  font-family: Arial, sans-serif;
}

main {
  max-width: 60rem;
  margin: 2rem auto;
  padding: 1rem;
}

.aviso {
  background-color: #f0f6ff;
  border-left: 4px solid #1e4e79;
  padding: 1rem;
}
```

La regla `.aviso` coincide con el atributo `class="aviso"` y aplica esos estilos al párrafo.

## 6. Cascada y herencia

La palabra **cascada** hace referencia a cómo se resuelven las reglas cuando varias afectan al mismo elemento. El navegador tiene en cuenta factores como el origen de la regla, su importancia, la especificidad del selector y el orden en que aparece.

Algunas propiedades, como `color` y `font-family`, suelen heredarse de los elementos antecesores si no se establece otro valor. Otras, como `margin` y `border`, normalmente no se heredan.

## 7. Modelo de caja

El navegador representa cada elemento como una caja. El **modelo de caja** incluye:

- **Contenido:** texto, imagen u otros elementos.
- **Relleno** (*padding*): espacio entre el contenido y el borde.
- **Borde** (*border*): línea que rodea el contenido y el relleno.
- **Margen** (*margin*): espacio exterior que separa la caja de otros elementos.

Comprender estas partes ayuda a controlar el tamaño y el espaciado de los elementos al diseñar una página.

## 8. Diseño adaptable y accesibilidad

Las **media queries** permiten aplicar reglas según características de la pantalla, como su anchura:

```css
@media (max-width: 600px) {
  main {
    padding: 0.5rem;
  }
}
```

Al diseñar, conviene comprobar que el texto tenga contraste suficiente, que los enlaces y controles sean reconocibles y que el contenido siga siendo usable en pantallas pequeñas. CSS debe mejorar la presentación sin ocultar la estructura y el significado que proporciona HTML.