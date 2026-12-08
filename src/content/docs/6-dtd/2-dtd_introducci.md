---
title: "2. Tutorial DTD: Introducción y declaración"
description: "Introducción a Document Type Definition (DTD), importancia de la validación y formas de declarar un DTD interno o externo."
sidebar:
  label: "2. Introducción y declaración"
  order: 2
---

En este tutorial de DTD se explican los conceptos fundamentales para comprender y utilizar el **Document Type Definition (DTD)**.

Aprenderás cómo crear un DTD, cómo definir elementos y atributos, y cómo establecer reglas de validación para garantizar la integridad y la coherencia de tus documentos XML. Descubrirás cómo especificar la estructura jerárquica de los elementos, cómo definir los tipos de datos permitidos y cómo establecer restricciones y relaciones entre ellos.

Además, exploraremos las diferentes opciones y características avanzadas de los DTD, como la definición de entidades, la inclusión de elementos externos y la reutilización de definiciones. Aprenderás cómo aprovechar al máximo el potencial de los DTD para crear documentos XML bien estructurados y válidos.

> **Nota:** Si aún no sabes cómo crear un documento XML te recomendamos comenzar con el tutorial de [1. Introducción a XML](/temario-virtual-LLMM/1-xml/1-introduccion-xml/).

## 2.1. Introducción a DTD

**DTD** (*Document Type Definition*, Definición de Tipo de Documento) es un lenguaje de marcado utilizado para definir la estructura y los tipos de datos permitidos en un documento XML. Proporciona un conjunto de reglas y especificaciones que permiten validar y verificar la conformidad de un documento XML con respecto a su estructura y contenido.

Es importante destacar que, en ausencia de un DTD, cualquier etiqueta que aparezca en un documento XML se considerará válida. En este caso, el *parser* solo puede verificar si el documento está bien formado, es decir, si sigue las reglas básicas de sintaxis del lenguaje XML.

No obstante, en entornos profesionales donde se utiliza XML, es fundamental especificar un DTD que defina de manera formal el lenguaje de etiquetado requerido. Esto debe hacerse como primer paso antes de comenzar a escribir cualquier documento XML. Al definir un DTD, se establecen reglas específicas sobre los elementos permitidos, los atributos que pueden contener, la estructura jerárquica y otras restricciones.

## 2.2. Importancia de definir un DTD

La existencia de un DTD permite garantizar que los documentos XML creados cumplan con las reglas y requisitos establecidos por el lenguaje. Esto ayuda a mantener la consistencia y la integridad de los documentos, así como facilitar el intercambio de datos entre diferentes sistemas y aplicaciones que utilizan XML. Por lo tanto, es esencial definir un DTD adecuado para asegurar la correcta interpretación y validación de los documentos XML en un entorno profesional.

## 2.3. Declaración del DTD

La declaración de un DTD en un archivo XML se puede realizar de dos maneras: **interna**, definiendo el DTD directamente dentro del archivo XML, o **externa**, haciendo referencia a un archivo DTD independiente.

### 2.3.1. Declaración de un DTD externo local o en una URL específica (`SYSTEM`)

La declaración de un DTD externo se coloca inmediatamente después de la definición de la versión y codificación del archivo XML, indicada por la línea `<?xml version="1.0" encoding="UTF-8"?>`. Esto asegura que el procesador XML reconozca las reglas definidas en el DTD antes de interpretar el contenido del documento.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE rootElement SYSTEM "dtdFile.dtd">
<rootElement>
  <!-- Contenido del documento XML -->
</rootElement>
```

Donde:
* `rootElement` es el nombre del elemento raíz del documento XML.
* `SYSTEM` indica que el archivo DTD externo se encuentra localmente en una dirección accesible mediante una ruta o URL.
* `dtdFile.dtd` es el nombre del archivo que contiene la definición del DTD o la URL en la que se encuentra el archivo.

#### Ejemplo con DTD externo

**`biblioteca.xml`**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE biblioteca SYSTEM "biblioteca.dtd">
<biblioteca>
  <libro>
    <titulo>El Señor de los Anillos</titulo>
    <autor>J.R.R. Tolkien</autor>
    <anio>1954</anio>
  </libro>
  <libro>
    <titulo>1984</titulo>
    <autor>George Orwell</autor>
    <anio>1949</anio>
  </libro>
</biblioteca>
```

**`biblioteca.dtd`**
```dtd
<!ELEMENT biblioteca (libro+)>
<!ELEMENT libro (titulo, autor, anio)>
<!ELEMENT titulo (#PCDATA)>
<!ELEMENT autor (#PCDATA)>
<!ELEMENT anio (#PCDATA)>
```

### 2.3.2. Declaración de un DTD externo online con identificador único (`PUBLIC`)

Otra forma de declarar el DTD es con `PUBLIC`, en vez de `SYSTEM`. La declaración DTD con `PUBLIC` se utiliza para referenciar un DTD externo que está registrado con un identificador público único. Este identificador permite que los procesadores XML busquen el DTD en una ubicación común o en un repositorio. Su uso más común es cuando el DTD es genérico o está diseñado para ser compartido entre diferentes sistemas o aplicaciones.

```xml
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN"
  "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
```

### 2.3.3. Declaración de un DTD interno definido en el propio documento XML

La declaración de un DTD interno se realiza dentro del mismo documento XML. Este tipo de DTD se incluye dentro de la etiqueta `<!DOCTYPE ...>` y define la estructura y las reglas que deben seguir los elementos y atributos dentro del documento XML. Veamos un ejemplo:

**`biblioteca.xml`**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE biblioteca [
  <!ELEMENT biblioteca (libro+)>
  <!ELEMENT libro (titulo, autor, anio)>
  <!ELEMENT titulo (#PCDATA)>
  <!ELEMENT autor (#PCDATA)>
  <!ELEMENT anio (#PCDATA)>
]>
<biblioteca>
  <libro>
    <titulo>El Señor de los Anillos</titulo>
    <autor>J.R.R. Tolkien</autor>
    <anio>1954</anio>
  </libro>
  <libro>
    <titulo>1984</titulo>
    <autor>George Orwell</autor>
    <anio>1949</anio>
  </libro>
</biblioteca>
```

En este ejemplo:
1. La declaración `<!DOCTYPE biblioteca [ ... ]>` indica que estamos definiendo un DTD interno para este documento XML.
2. Dentro de los corchetes `[...]`, se definen los elementos y sus estructuras:
   * `<!ELEMENT biblioteca (libro+)>` significa que el elemento `biblioteca` debe contener uno o más elementos `libro`.
   * `<!ELEMENT libro (titulo, autor, anio)>` define que cada `libro` debe tener un `titulo`, un `autor` y un `anio`.
   * `<!ELEMENT titulo (#PCDATA)>`, `<!ELEMENT autor (#PCDATA)>` y `<!ELEMENT anio (#PCDATA)>` indican que estos elementos deben contener datos de texto (*Parsed Character Data*).

La parte que aparece después del bloque `DOCTYPE` es el contenido del documento XML que sigue la estructura definida en el DTD.