---
title: "4. Tutorial DTD: Declaración de tipos de atributos"
description: "Definición de atributos en DTD mediante ATTLIST: valores predeterminados (#REQUIRED, #IMPLIED, #FIXED) y tipos de datos (CDATA, enumeración, ID/IDREF)."
sidebar:
  label: "4. Tipos de atributos"
  order: 4
---

Mediante DTD se pueden declarar los tipos de atributos que pueden tener los elementos en un documento XML. La sintaxis para la declaración de tipos de atributos en DTD es la siguiente:

```dtd
<!ATTLIST elemento atributo tipo valorPredeterminado>
```

Donde:

* `elemento` es el nombre del elemento al que se le va a declarar el atributo.
* `atributo` es el nombre del atributo que se está declarando.
* `tipo` especifica el tipo de datos del atributo. Puede ser `CDATA`, enumeración o `ID`/`IDREF`.
* `valorPredeterminado` indica el valor por defecto del atributo, si es que tiene uno. Puede ser `#REQUIRED`, `#IMPLIED`, `#FIXED` o un literal entre comillas.

## 4.1. Valor predeterminado: `#REQUIRED`, `#IMPLIED` o `#FIXED`

Además del nombre y el tipo del atributo también se puede especificar cómo debe comportarse el *parser* ante la presencia o ausencia de cierto atributo en un elemento del documento. Existen cuatro posibles alternativas:

* **`#REQUIRED`:** El atributo es de carácter obligatorio.
* **`#IMPLIED`:** El atributo es opcional.
* **`#FIXED`:** El atributo tiene un valor fijo declarado en el DTD (por ejemplo: `<!ATTLIST empresa pais CDATA #FIXED "España">`).
* **Valor por defecto:** Si se indica un valor entre comillas sin `#FIXED`, el atributo será opcional (`#IMPLIED`), pero si se omite en el XML el analizador le asignará automáticamente ese valor por defecto.

## 4.2. Tipo de datos del atributo: `CDATA`, enumeración o `ID`/`IDREF`

En la especificación DTD se pueden declarar diferentes tipos de atributos para los elementos de un documento XML. Los tipos de atributos más comunes son `CDATA`, enumeración y `ID`/`IDREF`.

### Atributo `CDATA`

* `CDATA` permite cualquier tipo de datos de caracteres, incluyendo texto, números, símbolos y caracteres especiales.
* No se aplican restricciones especiales a los valores del atributo.

**Sintaxis:**

```dtd
<!ATTLIST elemento atributo CDATA #IMPLIED>
```

**Ejemplo:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE galeria [
  <!ELEMENT galeria (imagen+)>
  <!ELEMENT imagen (#PCDATA)>
  <!ATTLIST imagen descripcion CDATA #IMPLIED> <!-- Define un atributo llamado descripcion para el elemento imagen. Este atributo es opcional (#IMPLIED) y puede contener cualquier cadena de texto. -->
]>
<galeria>
  <imagen descripcion="Una hermosa puesta de sol sobre el mar.">puesta_del_sol.jpg</imagen>
  <imagen descripcion="Un retrato en blanco y negro.">retrato_bn.jpg</imagen>
  <imagen>imagen_sin_descripcion.jpg</imagen>
</galeria>
```

### Atributo Enumeración

* El atributo puede tener un conjunto específico de valores predefinidos.
* Solo se pueden usar los valores enumerados en el atributo.
* Se declaran los valores posibles dentro de paréntesis y separados por tuberías (`|`).

**Sintaxis:**

```dtd
<!ATTLIST elemento atributo (valor1 | valor2 | valor3) #IMPLIED>
```

**Ejemplo:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE tienda [
  <!ELEMENT tienda (articulo+)>
  <!ELEMENT articulo (#PCDATA)>
  <!ATTLIST articulo estado (disponible | agotado | oferta) #IMPLIED> <!-- Define un atributo llamado estado para el elemento articulo, el cual puede tener uno de los tres valores: disponible, agotado u oferta. Este atributo es opcional. -->
]>
<tienda>
  <articulo estado="disponible">Televisor 4K</articulo>
  <articulo estado="oferta">Laptop Gamer</articulo>
  <articulo estado="agotado">Smartphone XYZ</articulo>
  <articulo>Mouse Inalámbrico</articulo> <!-- Sin estado especificado -->
</tienda>
```

### Atributo `ID` / `IDREF`

* Los atributos `ID` e `IDREF` se utilizan para establecer relaciones únicas entre elementos en un documento XML.
* El atributo `ID` debe ser un identificador único en todo el documento. Además, el valor de un atributo de tipo `ID` debe cumplir con las reglas de los `NMTOKEN`, que son cadenas de caracteres que solo pueden contener letras minúsculas, letras mayúsculas, números, puntos (`.`), guiones medios (`-`), guiones bajos (`_`), o el carácter dos puntos (`:`). Ten en cuenta también que un valor de `ID` **debe comenzar siempre con una letra** (o `_` / `:`).
* El atributo `IDREF` hace referencia al valor de un atributo `ID` existente en otro elemento.

**Sintaxis:**

```dtd
<!ATTLIST elemento atributo ID #REQUIRED>
<!ATTLIST elemento2 atributo IDREF #IMPLIED>
```

**Ejemplo:**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE red_social [
  <!ELEMENT red_social (persona+)>
  <!ELEMENT persona (nombre)>
  <!ELEMENT nombre (#PCDATA)>
  <!ATTLIST persona id ID #REQUIRED>
  <!ATTLIST persona amigo_id IDREF #IMPLIED>
]>
<red_social>
  <persona id="p1">
    <nombre>Juan Pérez</nombre>
  </persona>
  <persona id="p2" amigo_id="p1">
    <nombre>María López</nombre>
  </persona>
  <persona id="p3" amigo_id="p2">
    <nombre>Carlos García</nombre>
  </persona>
</red_social>
```

En este DTD:

1. `<!ELEMENT red_social (persona+)>`: Define que el documento contiene un elemento `red_social` que a su vez debe contener uno o más elementos `persona`.
2. `<!ELEMENT persona (nombre)>` y `<!ELEMENT nombre (#PCDATA)>`: Define que cada `persona` contiene un elemento `nombre`, el cual es un texto (`#PCDATA`).
3. `<!ATTLIST persona id ID #REQUIRED>`: Define que cada `persona` debe tener un atributo `id` único, que es obligatorio.
4. `<!ATTLIST persona amigo_id IDREF #IMPLIED>`: Define que cada `persona` puede tener un atributo opcional `amigo_id` que hace referencia al `id` de otra persona en el documento.

El ejemplo de XML muestra cómo se estructura un documento que utiliza este DTD, donde cada persona tiene un `ID` único y puede referenciar el `ID` de otra persona como su amigo.

## 4.3. Ejemplos de declaraciones de atributos

A continuación se muestran ejemplos habituales de declaraciones de tipos de atributos en DTD:

```dtd
<!ATTLIST libro titulo CDATA #REQUIRED>
```

En este ejemplo, se declara el atributo `titulo` para el elemento `libro` con tipo `CDATA`. El atributo es requerido (`#REQUIRED`), lo que significa que debe estar presente obligatoriamente en el elemento.

```dtd
<!ATTLIST producto categoria (electronicos | ropa | libros) "electronicos">
```

En este ejemplo, se declara el atributo `categoria` para el elemento `producto` con tipo enumeración. El atributo puede tener uno de los valores: `electronicos`, `ropa` o `libros`. Si no se indica en el XML, su valor predeterminado será `electronicos`.

```dtd
<!ATTLIST empleado id ID #REQUIRED>
```

En este ejemplo, se declara el atributo `id` para el elemento `empleado` con tipo `ID`. El atributo es requerido y debe ser un identificador único en todo el documento.