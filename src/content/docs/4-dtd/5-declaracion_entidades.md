---
title: "5. Tutorial DTD: Declaración de entidades"
description: "Definición y uso de entidades internas y externas mediante <!ENTITY> en DTD para reutilizar texto o incluir contenido externo en documentos XML."
sidebar:
  label: "5. Entidades"
  order: 5
---

En la especificación DTD, las **entidades** son utilizadas para definir símbolos o fragmentos de texto que pueden ser referenciados y utilizados en diferentes partes del documento XML. Hay dos tipos principales de entidades: **entidades internas** y **entidades externas**.

## 5.1. Declaración de entidades internas

* Las entidades internas se definen dentro del propio documento DTD.
* Se utilizan para definir símbolos o fragmentos de texto que pueden ser sustituidos en el contenido del documento.
* La sintaxis para declarar una entidad interna es la siguiente:

```dtd
<!ENTITY nombre "valor">
```

Donde `nombre` es el identificador de la entidad y `valor` es el texto o símbolo que representa la entidad.

### Ejemplo de declaración de entidad interna

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE articulos [
  <!ENTITY autor "Eniun">
  <!ENTITY sitio-web "https://www.eniun.com">
  <!ELEMENT articulos (articulo+)>
  <!ELEMENT articulo (titulo, contenido)>
  <!ELEMENT titulo (#PCDATA)>
  <!ELEMENT contenido (#PCDATA)>
]>
<articulos>
  <articulo>
    <titulo>El Futuro de la Tecnología</titulo>
    <contenido>
      Este artículo fue escrito por &autor;. Para más información, visita &sitio-web;.
    </contenido>
  </articulo>
  <articulo>
    <titulo>Innovaciones en Inteligencia Artificial</titulo>
    <contenido>
      Descubre los últimos avances, cortesía de &autor;. Encuentra más detalles en &sitio-web;.
    </contenido>
  </articulo>
</articulos>
```

## 5.2. Declaración de entidades externas

* Las entidades externas se definen fuera del documento DTD, en archivos separados.
* Se utilizan para definir contenido que puede ser referenciado desde múltiples documentos XML.
* La sintaxis para declarar una entidad externa es la siguiente:

```dtd
<!ENTITY nombre SYSTEM "ruta/del/archivo">
```

Donde `nombre` es el nombre de la entidad y `ruta/del/archivo` es la ubicación del archivo que contiene el valor de la entidad.

### Ejemplo de declaración de entidad externa

```dtd
<!ENTITY datosExternos SYSTEM "datos.xml">
```

## 5.3. Uso de referencias de entidad en XML

Una vez que se definen las entidades, se pueden utilizar en el contenido del documento XML utilizando la **referencia de entidad**. Para referenciar una entidad en el documento, se utiliza su nombre precedido por el símbolo `&` y seguido por `;` (es decir, `&nombre;`).

Ejemplo de uso de entidades en el contenido del documento XML:

```xml
<libro>
  <titulo>&autor; - Mi libro</titulo>
  <sitio>&sitio-web;</sitio>
</libro>
```

Al utilizar entidades, se puede mejorar la legibilidad, la reutilización de contenido y la fácil actualización de los valores en todo el documento XML.