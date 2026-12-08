---
title: "1. Documentos XML bien formados y válidos"
description: "Diferencias entre documentos XML bien formados y válidos, verificación en VS Code y ejercicio práctico de corrección."
sidebar:
  label: "1. XML Bien formados y válidos"
  order: 1
---

Los documentos XML bien formados y válidos son elementos fundamentales en el mundo de la programación y la gestión de datos. Veamos cuáles son sus características.

## 1.1. Documentos XML bien formados

En XML, un **documento bien formado** (*well-formed document*) es aquel que sigue las reglas de sintaxis y estructura del lenguaje XML. A lo largo del tutorial se han explicado las características que deben tener los documentos XML; veamos los requisitos más importantes:

1. **Declaración XML (*XML declaration*):** El documento debe comenzar con una declaración XML que indique la versión de XML utilizada y la codificación de caracteres, por ejemplo: `<?xml version="1.0" encoding="UTF-8"?>`.
2. **Elemento raíz único (*single root element*):** El documento debe tener un elemento raíz único que englobe a todos los demás elementos. Este elemento raíz debe abrirse y cerrarse correctamente, es decir, debe tener una etiqueta de apertura y una etiqueta de cierre.
3. **Etiquetas de apertura y cierre (*opening and closing tags*):** Todas las etiquetas de apertura deben tener su correspondiente etiqueta de cierre, y deben estar anidadas correctamente. Por ejemplo: `<etiqueta>contenido</etiqueta>`.
4. **Atributos entre comillas (*quoted attributes*):** Si un elemento tiene atributos, los valores de los atributos deben estar entre comillas; tanto comillas simples (`'`) como comillas dobles (`"`) son aceptadas.
5. **Entidades de caracteres (*character entities*):** Los caracteres especiales como `<`, `>`, `&`, `'` y `"` deben ser reemplazados por las entidades de caracteres correspondientes. Por ejemplo, `<` se reemplaza por `&lt;`, `>` por `&gt;`, `&` por `&amp;`, entre otros.
6. **Comentarios (*comments*):** Se pueden incluir comentarios dentro del documento XML utilizando la sintaxis `<!-- comentario -->`. Los comentarios no deben interferir con la estructura del documento.
7. **Espacios en blanco (*blank spaces*):** Los espacios en blanco, como tabulaciones, espacios y saltos de línea, se consideran insignificantes en XML, a menos que estén antes o en medio del nombre de una etiqueta.
8. **Anidamiento adecuado (*proper nesting*):** Los elementos deben estar anidados de manera adecuada, es decir, un elemento no puede abrirse dentro de otro elemento y cerrarse fuera de él.

### 1.1.1. Verificar que un documento está bien formado en VS Code

Para verificar que un documento XML está bien formado en Visual Studio Code (VS Code), puedes seguir estos pasos:

1. **Instalar una extensión de XML:** Primero, asegúrate de tener instalada una extensión que soporte XML. Una de las más populares es **XML Tools** de Josh Johnson. Puedes instalarla desde la sección de extensiones en VS Code buscando `XML Tools` (consulta cómo se instala en el apartado [3. Cómo se crea un documento XML](/temario-virtual-LLMM/1-xml/3-crear-xml/)).
2. **Abrir el documento XML:** Abre tu archivo XML en VS Code.
3. **Utilizar la extensión:** Si tienes instalada **XML Tools** o una extensión similar, normalmente analizará automáticamente el documento XML. Si el archivo está mal formado, la extensión resaltará los errores.
4. **Comprobación manual:** También puedes comprobar manualmente si el documento está bien formado a partir de las indicaciones vistas anteriormente.
5. **Formatear el documento:** Puedes utilizar la función de formateo automático de **XML Tools** para organizar y limpiar el código, lo que puede ayudar a identificar errores de formato. Simplemente haz clic derecho en el documento y selecciona **Format Document** o utiliza el atajo `Shift + Alt + F` en Windows/Linux o `Shift + Option + F` en macOS.

## 1.2. Documentos XML válidos

Un **documento válido** (*valid document*) es aquel que, además de estar bien formado, cumple con un conjunto de reglas adicionales definidas en un **DTD** (*Document Type Definition*, Definición de Tipo de Documento) o en un esquema **XSD** (*XML Schema Definition*, Definición de Esquema XML) que veremos detalladamente en las próximas unidades. Veamos un ejemplo de un documento XML bien formado y válido:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<libreria xmlns="http://www.example.com/libreria"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.example.com/libreria libreria.xsd">
  <libro>
    <titulo>El Gran Gatsby</titulo>
    <autor>F. Scott Fitzgerald</autor>
    <anio>1925</anio>
  </libro>
  <libro>
    <titulo>1984</titulo>
    <autor>George Orwell</autor>
    <anio>1949</anio>
  </libro>
</libreria>
```

En este ejemplo, el documento XML está bien formado porque cumple con las reglas de sintaxis, como el uso de etiquetas de apertura y cierre, el uso de comillas para delimitar los valores de atributos y el uso de entidades para los caracteres especiales.

Además, el documento es válido si se comprueba contra un esquema XML llamado `libreria.xsd` que define la estructura y restricciones para los elementos y atributos del documento. La declaración del espacio de nombres, `xmlns`, y la referencia al esquema en el atributo `xsi:schemaLocation` son utilizados para asociar el documento con el esquema y validar su conformidad.

Es importante mencionar que los detalles exactos de un documento válido dependerán del esquema o DTD específico utilizado y las reglas definidas en él.

## 1.3. Comprueba tu aprendizaje

Corrige el siguiente documento XML para que esté bien formado:

```xml
<?xml version="1.0" encoding="UTF-8"
<catalogo>
  <producto>
    <nombre>Camisa de manga corta</nombre>
    <precio moneda="euros">19.99<precio>
    <disponible>true</disponible>
  <producto>
  <producto>
    <nombre>Pantalón vaquero</nombre>
    <precio moneda="euros" moneda="dolar">29.99</precio>
    <disponible>false</disponible>
  </producto>
  <producto>
    <nombre moneda="euros">Zapatos de cuero</nombre>
    <precio>79.99</precio>
    <disponible>true</disponible>
  </producto>
</catalogo>
```

### Correcciones realizadas

1. Se cerró la etiqueta de declaración XML (`?>`).
2. Se cerró correctamente la etiqueta de cierre `</precio>` en el primer producto.
3. Se corrigió la etiqueta de cierre `</producto>` al final del primer producto (faltaba la barra `/`).
4. Se eliminó el atributo repetido `moneda` en el segundo producto, ya que cada atributo debe ser único dentro de un mismo elemento.
5. Se movió el atributo `moneda="euros"` de `<nombre>` a `<precio>` en el tercer producto para mantener la coherencia semántica con el resto de elementos.

El documento corregido queda de la siguiente manera:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<catalogo>
  <producto>
    <nombre>Camisa de manga corta</nombre>
    <precio moneda="euros">19.99</precio>
    <disponible>true</disponible>
  </producto>
  <producto>
    <nombre>Pantalón vaquero</nombre>
    <precio moneda="dolar">29.99</precio>
    <disponible>false</disponible>
  </producto>
  <producto>
    <nombre>Zapatos de cuero</nombre>
    <precio moneda="euros">79.99</precio>
    <disponible>true</disponible>
  </producto>
</catalogo>
```

Ahora el documento XML está bien formado y listo para ser procesado correctamente.

Veamos ahora los espacios de nombres en XML y cómo nos permiten organizar y distinguir elementos con el mismo nombre en diferentes contextos: [6. Espacios de nombres en XML](/temario-virtual-LLMM/1-xml/6_espacios_de_nombres_en_xml/).