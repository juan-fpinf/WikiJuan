---
title: "6. Tutorial DTD: Validación y ejemplos"
description: "Cómo validar documentos XML asociados a un DTD mediante Visual Studio Code y ejemplos prácticos de DTD interno y externo."
sidebar:
  label: "6: Validación y ejemplos"
  order: 6
---

## 6.1. Cómo validar un documento XML asociado a un DTD

Para validar un documento XML asociado a un DTD, puedes seguir estos pasos:

1. Crea un archivo XML válido que esté asociado a un DTD tal y como hemos visto en este tutorial.

2. Utiliza una herramienta o método para validar el documento XML con la DTD asociada:

   * **Editor de código y complemento:** Por ejemplo, Visual Studio Code junto con la extensión **XML de Red Hat**.

   * **Herramientas online:** Como [truugo.com/xml_validator/](https://truugo.com/xml_validator/).

   * **Programas específicos:** Como XMLSpy, Oxygen XML Editor o Altova XMLSpy.

   * **Herramientas en línea de comandos:** Si trabajas en consola o terminal, puedes utilizar herramientas como `xmllint` o `xmlstarlet` para validar el documento XML con la DTD asociada (`xmllint --noout --dtdvalid archivo.dtd archivo.xml`).

### 6.1.1. Validar documento XML con Visual Studio Code y la extensión XML de Red Hat

Para validar un DTD en Visual Studio Code usando la extensión **XML de Red Hat**, sigue estos pasos:

1. **Crear o abrir un archivo DTD:**

   * Crea o abre el archivo DTD referenciado por tu archivo XML.

   * Escribe o asegúrate de que el DTD esté correctamente formateado.

2. **Validación:**

   * La extensión XML de Red Hat proporciona validación en tiempo real.

   * Al escribir o hacer cambios en tu archivo XML o DTD, la extensión verificará automáticamente la conformidad.

   * Si hay errores, aparecerán subrayados en color rojo en el código.

3. **Solución de problemas:**

   * Si encuentras errores, revisa las líneas indicadas en la **Vista de Problemas** (`Ctrl + Shift + M`).

   * Asegúrate de que la estructura del XML y las definiciones en el DTD coincidan.

   * Corrige cualquier error que la extensión te señale.

#### Ejemplo de errores habituales en la validación

* **DTD externo sin errores:** Todos los elementos del XML coinciden en nombre, orden y cardinalidad con las reglas declaradas en el archivo `.dtd`.

* **DTD externo con errores:** Si en el DTD se ha definido el elemento `title` (`<!ELEMENT title (#PCDATA)>`) pero en el documento XML se escribe `<titulo>`, la extensión marcará `<titulo>` en rojo indicando que el elemento no está declarado en el modelo de contenido.

* **DTD interno con errores:** De igual modo, cualquier etiqueta omitida, desordenada o no declarada dentro del bloque `<!DOCTYPE ... [ ... ]>` se reportará al instante en la pestaña **Problemas** de VS Code.

> **Nota:** Antes de comenzar con los ejercicios avanzados de DTD, es recomendable haber repasado los [7. Ejercicios resueltos XML](/temario-virtual-LLMM/1-xml/7_ejercicios_resueltos_xml/).

## 6.2. Ejemplos prácticos de DTD

### 6.2.1. Ejemplo de DTD interno

En este ejemplo, se declara un DTD interno dentro del propio documento XML. El DTD define la estructura y los tipos de elementos permitidos en el documento. En este caso, se define el elemento raíz `libro` que debe contener los elementos `titulo`, `autor` y `anio`.

Cada elemento se declara utilizando la sintaxis `<!ELEMENT nombre tipo>`, donde `nombre` es el nombre del elemento y `tipo` especifica el tipo de contenido permitido. En este caso, se utiliza el tipo `#PCDATA` que indica que el contenido del elemento es texto plano.

**`libro.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE libro [
  <!ELEMENT libro (titulo, autor, anio)>
  <!ELEMENT titulo (#PCDATA)>
  <!ELEMENT autor (#PCDATA)>
  <!ELEMENT anio (#PCDATA)>
]>
<libro>
  <titulo>Clean Code: A Handbook of Agile Software Craftsmanship</titulo>
  <autor>Robert C. Martin</autor>
  <anio>2008</anio>
</libro>
```

### 6.2.2. Ejemplo de DTD externo

En este ejemplo, el archivo XML `libros.xml` hace referencia al DTD externo `libros.dtd` mediante la declaración `DOCTYPE`. El DTD define la estructura y las reglas de validación para el elemento `libros` y sus elementos hijos `libro`, `titulo`, `autor` y `anio`. El DTD especifica que `libros` puede contener cero o más elementos `libro` (`libro*`) y que cada `libro` debe contener los elementos `titulo`, `autor` y `anio`.

Al utilizar un DTD externo, se separa la definición de la estructura del documento XML en un archivo aparte, lo cual permite reutilizar el mismo DTD en múltiples documentos XML. Esto facilita la gestión y mantenimiento de los esquemas de validación.

**`libros.xml`**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE libros SYSTEM "libros.dtd">
<libros>
  <libro>
    <titulo>HTML y CSS: Diseño y construcción de sitios web</titulo>
    <autor>Jon Duckett</autor>
    <anio>2011</anio>
  </libro>
  <libro>
    <titulo>Responsive Web Design</titulo>
    <autor>Ethan Marcotte</autor>
    <anio>2011</anio>
  </libro>
</libros>
```

**`libros.dtd`**

```dtd
<!ELEMENT libros (libro*)>
<!ELEMENT libro (titulo, autor, anio)>
<!ELEMENT titulo (#PCDATA)>
<!ELEMENT autor (#PCDATA)>
<!ELEMENT anio (#PCDATA)>
```