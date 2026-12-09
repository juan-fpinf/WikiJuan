---
title: Introducción a XHTML
description: Relación entre XHTML, HTML y XML, reglas de sintaxis y uso de documentos XHTML.
sidebar:
  label: 1. Introducción a XHTML
  order: 1
---
## 1. ¿Qué es XHTML?

**XHTML** (*Extensible HyperText Markup Language*) es una familia de lenguajes para estructurar documentos web que expresa el vocabulario de HTML con sintaxis XML. Combina elementos conocidos de HTML —como títulos, párrafos e imágenes— con las reglas estrictas de escritura de XML.

Por tanto, XHTML no es un lenguaje de programación: marca la estructura del contenido. Tampoco es lo mismo que XML genérico; XHTML define elementos destinados a documentos web, mientras que XML permite crear vocabularios de marcado para otros tipos de datos.

## 2. HTML, XHTML y XML

| Tecnología     | Propósito                                                            | Sintaxis y vocabulario                                                                               |
| :-------------- | :-------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| **HTML**  | Estructurar contenido web.                                            | Usa elementos definidos por el estándar HTML y normalmente se procesa como HTML en los navegadores. |
| **XHTML** | Estructurar contenido web con reglas XML.                             | Usa elementos de HTML y exige documentos bien formados según XML.                                   |
| **XML**   | Representar e intercambiar datos estructurados de distintos dominios. | Permite definir vocabularios de elementos y atributos propios.                                       |

HTML y XHTML pueden parecerse mucho al escribirlos. La diferencia clave es que un documento XHTML debe respetar la sintaxis XML, mientras que los analizadores HTML de los navegadores suelen aplicar reglas de recuperación ante ciertos errores.

## 3. Reglas de sintaxis XHTML

Al escribir XHTML se deben respetar las reglas de XML y el vocabulario correspondiente:

1. **Cerrar todos los elementos.** Los elementos que contienen contenido tienen etiquetas de apertura y cierre. Los elementos vacíos, como `img` y `br`, se cierran con una barra final: `<img />`, `<br />`.
2. **Anidar correctamente los elementos.** El último elemento abierto debe ser el primero en cerrarse.
3. **Escribir los nombres en minúsculas.** Es la forma convencional y compatible con los nombres de elementos HTML.
4. **Poner los valores de atributos entre comillas.** Por ejemplo, `href="pagina.html"`.
5. **Escribir los atributos con nombre y valor.** En vez de `checked`, se escribe `checked="checked"`.
6. **Escapar caracteres reservados.** Por ejemplo, `&amp;` representa `&` y `&lt;` representa `<` en el contenido de texto.
7. **Declarar el espacio de nombres XHTML** en el elemento raíz del documento.

## 4. Ejemplo

Este fragmento muestra un documento XHTML con etiquetas cerradas, atributos entre comillas y el espacio de nombres XHTML:

```xml
<html xmlns="http://www.w3.org/1999/xhtml" lang="es" xml:lang="es">
  <head>
    <title>Ejemplo XHTML</title>
  </head>
  <body>
    <h1>Mi página</h1>
    <p>Lenguaje de marcado XML & HTML.</p>
    <img src="logo.png" alt="Logotipo" />
  </body>
</html>
```

El fragmento está bien formado como XML. Para validar un documento XHTML completo, además debe cumplir las reglas de la versión o del esquema que se utilice.

## 5. Procesamiento y validación

El tipo de contenido con el que se sirve un documento determina cómo lo procesa el navegador. Si se envía como `application/xhtml+xml`, se analiza como XML y un error de sintaxis puede impedir que se muestre correctamente. Si se envía como `text/html`, se procesa con las reglas del analizador HTML, que puede recuperarse de algunos errores.

Para comprobar que un documento cumple las reglas de una versión de XHTML se puede validar con la DTD o el esquema correspondiente. La buena formación XML y la validación son comprobaciones relacionadas, pero distintas: un documento puede estar bien formado y no cumplir las reglas de su esquema.

## 6. ¿Cuándo se utiliza?

HTML servido como `text/html` es la opción habitual para la mayoría de las páginas web. XHTML puede ser útil cuando se necesita que el documento se procese como XML o se integre con herramientas y flujos de trabajo XML. La elección depende de los requisitos de compatibilidad y del modo en que se servirá y procesará el documento.
