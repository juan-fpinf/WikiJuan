---
title: "4. Caracteres especiales en XML"
description: "Uso de entidades, códigos decimales y códigos hexadecimales para representar caracteres reservados en XML."
sidebar:
  label: "4. Caracteres especiales"
  order: 4
---

En XML y HTML, algunos caracteres tienen un significado especial (*special characters*) y no pueden ser usados directamente en el contenido del documento. En su lugar, se deben utilizar **entidades** (*entities*) o **referencias** (*references*) de caracteres para representar estos caracteres especiales:

1. **Entidades (*entities*):** Son secuencias de caracteres que representan símbolos especiales. Comienzan con un ampersand (`&`), seguido de un nombre o número y terminan con un punto y coma (`;`). Las entidades son fáciles de leer y entender.
2. **Códigos decimales (*decimal codes*):** Son valores numéricos que representan símbolos en la tabla ASCII/Unicode. Estos códigos se escriben en la forma `&#n;`, donde `n` es el número decimal correspondiente al símbolo.
3. **Códigos hexadecimales (*hexadecimal codes*):** Son valores numéricos en base 16 que representan símbolos en la tabla ASCII/Unicode. Son similares a los códigos decimales, pero utilizan una representación en base 16 en lugar de base 10. Estos códigos se escriben en la forma `&#xn;`, donde `n` es el valor hexadecimal correspondiente al símbolo.

En la tabla siguiente tienes algunos ejemplos de caracteres especiales en XML y su representación en entidad y referencia en decimal y hexadecimal:

| Carácter | Entidad | Decimal | Hexadecimal |
| :---: | :---: | :---: | :---: |
| `"` | `&quot;` | `&#34;` | `&#x22;` |
| `&` | `&amp;` | `&#38;` | `&#x26;` |
| `'` | `&apos;` | `&#39;` | `&#x27;` |
| `<` | `&lt;` | `&#60;` | `&#x3C;` |
| `>` | `&gt;` | `&#62;` | `&#x3E;` |
| `©` | `&copy;` | `&#169;` | `&#xA9;` |
| `€` | `&euro;` | `&#8364;` | `&#x20AC;` |

*Tabla 1. Caracteres especiales*

Estas referencias se utilizan para evitar conflictos con la sintaxis XML y asegurar que los caracteres especiales sean interpretados correctamente. En el siguiente ejemplo, el carácter `<` se mostrará correctamente en el contenido del elemento sin causar errores en el análisis del documento XML:

```xml
<ejemplo>Este es un ejemplo de uso del carácter &lt; en XML.</ejemplo>
```

En el ejemplo que se muestra a continuación se representa el símbolo `€` de las tres formas explicadas en la Tabla 1:

```xml
<!-- Utilizando el código Unicode hexadecimal -->
<texto>&#x20AC;</texto>

<!-- Utilizando el código Unicode decimal -->
<texto>&#8364;</texto>

<!-- Utilizando el nombre de entidad predefinida -->
<texto>&euro;</texto>
```

Puedes consultar más caracteres y símbolos en [ascii.cl/es/codigos-html.htm](https://ascii.cl/es/codigos-html.htm).

---

En la siguiente sección veremos cómo asociar un archivo CSS a XML para mejorar su presentación visual: [5. Asociar CSS a XML](/aula-virtual/3-xml/3-5-asociar-css-xml/).