---
title: "3. Tutorial DTD: Declaración de tipos de elementos"
description: "Definición de la estructura y composición de elementos en DTD: contenido estructurado, elementos vacíos, PCDATA, factores de repetición y elementos mixtos."
sidebar:
  label: "3. Tipos de elementos"
  order: 3
---

En DTD, la declaración de tipos de elementos se utiliza para definir la estructura y composición de los elementos en un documento XML. Permite especificar qué elementos son válidos en el documento y qué elementos pueden contener.

La sintaxis básica para la declaración de tipos de elementos en DTD es la siguiente:

```dtd
<!ELEMENT elemento tipo> <!-- Sintaxis -->
```

Donde `elemento` es el nombre del elemento que se está declarando y `tipo` es el tipo de elemento o modelo de contenido que se está especificando.

Veamos los distintos tipos de elementos:

## 3.1. Elemento con contenido estructurado

Se utiliza para declarar elementos que tienen una estructura específica y pueden contener otros elementos en un orden determinado. Se especifica mediante una combinación de elementos y operadores. Se distinguen varios tipos:

### Secuenciales (contiene elementos hijos en orden)

```dtd
<!ELEMENT elemento (subelemento1, subelemento2, subelemento3)> <!-- Sintaxis -->
<!ELEMENT receta (titulo, ingredientes, pasos)> <!-- Ejemplo -->
```

Por ejemplo:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE receta [
  <!ELEMENT receta (titulo, ingredientes, pasos)> <!-- Declara que el elemento "receta" debe contener "titulo", "ingredientes" y "pasos", en ese orden específico. -->
  <!ELEMENT titulo (#PCDATA)>
  <!ELEMENT ingredientes (ingrediente+)>
  <!ELEMENT ingrediente (#PCDATA)>
  <!ELEMENT pasos (paso+)>
  <!ELEMENT paso (#PCDATA)>
]>
<receta>
  <titulo>Tarta de Chocolate</titulo>
  <ingredientes>
    <ingrediente>Harina</ingrediente>
    <ingrediente>Azúcar</ingrediente>
    <ingrediente>Cacao en polvo</ingrediente>
  </ingredientes>
  <pasos>
    <paso>Mezclar todos los ingredientes secos.</paso>
    <paso>Hornear durante 25 minutos a 180 grados Celsius.</paso>
  </pasos>
</receta>
```

### Enumeración o alternativos (contiene uno y solo uno de los elementos hijos)

```dtd
<!ELEMENT elemento (subelemento1 | subelemento2 | subelemento3)> <!-- Sintaxis -->
<!ELEMENT producto (telefono | tablet | laptop)> <!-- Ejemplo -->
```

Por ejemplo:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE productos [
  <!ELEMENT productos (producto+)>
  <!ELEMENT producto (telefono | tablet | laptop)> <!-- Define que el elemento producto debe contener uno de los tres elementos: telefono, tablet o laptop. -->
  <!ELEMENT telefono (#PCDATA)>
  <!ELEMENT tablet (#PCDATA)>
  <!ELEMENT laptop (#PCDATA)>
]>
<productos>
  <producto>
    <telefono>Modelo de teléfono</telefono>
  </producto>
  <producto>
    <tablet>Modelo de tablet</tablet>
  </producto>
  <producto>
    <laptop>Modelo de laptop</laptop>
  </producto>
</productos>
```

## 3.2. Elemento vacío

Se representa con la palabra clave `EMPTY` y se utiliza para declarar elementos que no pueden contener contenido interno.

```dtd
<!ELEMENT elemento EMPTY> <!-- Sintaxis -->
<!ELEMENT plato EMPTY> <!-- Ejemplo -->
```

Por ejemplo:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE recetario [
  <!ELEMENT recetario (plato)>
  <!ELEMENT plato EMPTY>
]>
<recetario>
  <plato />
</recetario>
```

## 3.3. Elemento que contiene datos

Se representa con la palabra clave `#PCDATA` (*Parsed Character Data*) y se utiliza para declarar elementos que pueden contener texto sin formato.

```dtd
<!ELEMENT elemento (#PCDATA)> <!-- Sintaxis -->
<!ELEMENT titulo (#PCDATA)> <!-- Ejemplo -->
```

Por ejemplo:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE biblioteca [
  <!ELEMENT biblioteca (libro+)>
  <!ELEMENT libro (titulo, autor, descripcion)>
  <!ELEMENT titulo (#PCDATA)> <!-- (#PCDATA): Estos elementos están definidos para contener texto sin formato (Parsed Character Data), lo que significa que pueden contener cualquier texto. -->
  <!ELEMENT autor (#PCDATA)>
  <!ELEMENT descripcion (#PCDATA)>
]>
<biblioteca>
  <libro>
    <titulo>El Principito</titulo>
    <autor>Antoine de Saint-Exupéry</autor>
    <descripcion>Un pequeño príncipe viaja por el universo descubriendo la extrañeza de los adultos.</descripcion>
  </libro>
  <libro>
    <titulo>Cien Años de Soledad</titulo>
    <autor>Gabriel García Márquez</autor>
    <descripcion>La historia mágica y realista de la familia Buendía en el mítico pueblo de Macondo.</descripcion>
  </libro>
</biblioteca>
```

## 3.4. Elementos con factor de repetición

El factor de repetición en DTD nos permite establecer cuántas veces puede aparecer un elemento o grupo de elementos dentro de otro elemento.

| Carácter | Descripción |
| :--- | :--- |
| `*` | El elemento o grupo de elementos puede repetirse **0 o más veces**. |
| `?` | El elemento o grupo de elementos puede aparecer **0 o 1 vez**. |
| `+` | El elemento o grupo de elementos puede repetirse **1 o más veces**. |
| *N/A* | Por defecto, el elemento debe aparecer **exactamente 1 vez**. |

*Tabla 1. Caracteres de factor de repetición en DTD*

A continuación se muestran varios ejemplos de cómo se utilizan los caracteres de factor de repetición:

1. **Carácter `*` (cero o más repeticiones):**

```dtd
<!ELEMENT elementos (elemento*)>
```

En este ejemplo, el elemento `elementos` puede contener cero o más repeticiones del elemento `elemento`. Por ejemplo:

```xml
<elementos>
  <elemento>Texto 1</elemento>
  <elemento>Texto 2</elemento>
</elementos>
```

Pero también puede no contener ningún elemento:

```xml
<elementos></elementos>
```

2. **Carácter `?` (cero o una repetición):**

```dtd
<!ELEMENT elemento (subelemento?)>
```

En este ejemplo, el elemento `elemento` puede contener cero o una repetición del elemento `subelemento`. Por ejemplo:

```xml
<elemento>
  <subelemento>Texto</subelemento>
</elemento>
```

Pero también puede no contener el elemento `subelemento`:

```xml
<elemento></elemento>
```

3. **Carácter `+` (una o más repeticiones):**

```dtd
<!ELEMENT elementos (elemento+)>
```

En este ejemplo, el elemento `elementos` debe contener al menos una repetición del elemento `elemento`, pero puede contener más. Por ejemplo:

```xml
<elementos>
  <elemento>Texto 1</elemento>
  <elemento>Texto 2</elemento>
</elementos>
```

Pero **no** puede estar vacío (sería inválido según el DTD):

```xml
<!-- Inválido para (elemento+) -->
<elementos></elementos>
```

4. **Por defecto (una única repetición):**

Si no especificamos ningún carácter de factor de repetición, se asume que el elemento debe aparecer una sola vez. Por ejemplo:

```dtd
<!ELEMENT elemento (subelemento)>
```

En este ejemplo, el elemento `elemento` debe contener una repetición del elemento `subelemento`:

```xml
<elemento>
  <subelemento>Texto</subelemento>
</elemento>
```

No puede estar vacío ni tener más de una repetición.

## 3.5. Elementos mixtos

En DTD, se pueden declarar elementos mixtos que permiten la combinación de contenido de texto y otros elementos dentro del mismo elemento. Para declarar un elemento mixto, se utiliza la siguiente sintaxis:

```dtd
<!ELEMENT elemento (#PCDATA | subelemento)*>
```

En esta declaración, `elemento` es el nombre del elemento mixto. `(#PCDATA | subelemento)*` indica que el elemento puede contener contenido de texto (`#PCDATA`) y/o el subelemento especificado. El asterisco (`*`) al final es obligatorio en modelos mixtos e indica que el contenido puede repetirse cero o más veces.

A continuación se muestra un ejemplo de una declaración de elemento mixto en DTD:

```dtd
<!ELEMENT paragraph (#PCDATA | emphasis | link)*>
```

En este ejemplo, el elemento `paragraph` puede contener texto (`#PCDATA`) y/o los elementos `emphasis` y `link`. Puede haber cero o más repeticiones de estos elementos dentro de un `paragraph`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE documento [
  <!ELEMENT documento (paragraph+)>
  <!ELEMENT paragraph (#PCDATA | emphasis | link)*>
  <!ELEMENT emphasis (#PCDATA)>
  <!ELEMENT link (#PCDATA)>
]>
<documento>
  <paragraph>
    Este es un ejemplo de un <emphasis>párrafo</emphasis> con texto normal,
    <emphasis>texto enfatizado</emphasis>, y un <link>enlace</link>.
  </paragraph>
  <paragraph>
    Aquí hay otro <emphasis>párrafo</emphasis> con diferentes elementos.
  </paragraph>
</documento>
```