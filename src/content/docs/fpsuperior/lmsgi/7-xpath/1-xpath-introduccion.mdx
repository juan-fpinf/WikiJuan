---
title: "1. Introducción a XPath"
description: "Qué es XPath y cómo seleccionar elementos, atributos y otros nodos de un documento XML mediante rutas, predicados y funciones."
sidebar:
  label: "1. Introducción a XPath"
  order: 1
---

**XPath** (*XML Path Language*, lenguaje de rutas XML) es un lenguaje para localizar y seleccionar información dentro de un documento XML. Permite navegar por su estructura jerárquica y buscar elementos, atributos, texto y otros nodos sin tener que recorrer manualmente todo el documento.

XPath se utiliza, entre otros contextos, en **XSLT** para transformar documentos XML, en **XQuery** para consultar colecciones XML y en herramientas de procesamiento XML para localizar datos concretos. En esta introducción usaremos principalmente la sintaxis de **XPath 1.0**, que sigue siendo habitual en muchos procesadores y herramientas. Las versiones posteriores incorporan características adicionales.

## 1.1. Documento XML de ejemplo

Usaremos el siguiente documento para ilustrar las expresiones XPath:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<biblioteca>
  <libro id="l1" categoria="programacion">
    <titulo>Aprender XML</titulo>
    <autor>Ana Ruiz</autor>
    <anio>2022</anio>
    <precio moneda="EUR">24.95</precio>
  </libro>
  <libro id="l2" categoria="novela">
    <titulo>El jardín secreto</titulo>
    <autor>Frances Hodgson Burnett</autor>
    <anio>1911</anio>
    <precio moneda="EUR">18</precio>
  </libro>
</biblioteca>
```

La raíz del documento es `biblioteca`. Dentro de ella hay dos elementos `libro`, y cada uno contiene elementos como `titulo` y `autor`, además de atributos como `id` y `categoria`.

## 1.2. ¿Qué selecciona XPath?

XPath trabaja con los nodos de un documento XML. Los tipos de nodo más importantes en este nivel son:

* **Nodo raíz**: representa el documento completo; no debe confundirse con el elemento raíz, que en el ejemplo es `biblioteca`.
* **Nodos de elemento**: representan etiquetas como `biblioteca`, `libro` o `titulo`.
* **Nodos de atributo**: representan atributos como `id="l1"` o `moneda="EUR"`.
* **Nodos de texto**: contienen el texto situado entre las etiquetas, como `Aprender XML`.
* **Nodos de comentario** e **instrucciones de procesamiento**, si aparecen en el documento.

Una expresión XPath puede seleccionar uno o varios nodos, o calcular un valor a partir de ellos. Por ejemplo, `//titulo` selecciona elementos; `count(//libro)` calcula cuántos hay; y `string(//titulo)` obtiene una representación textual del primer nodo seleccionado.

## 1.3. Rutas de ubicación

Una ruta XPath se compone de uno o varios **pasos** separados por `/`. Cada paso indica cómo avanzar desde el nodo de contexto.

### Ruta absoluta y ruta relativa

Una ruta que comienza por `/` parte de la raíz del documento:

```xpath
/biblioteca/libro/titulo
```

Selecciona los elementos `titulo` que sean hijos de `libro`, cuando ese `libro` es hijo de `biblioteca`.

Una ruta que no comienza por `/` es relativa al nodo de contexto. Por ejemplo, si el contexto actual es `biblioteca`, la expresión siguiente selecciona sus hijos `libro`:

```xpath
libro
```

En un procesador o una herramienta, el nodo de contexto inicial depende de dónde se evalúe la expresión.

### Seleccionar desde cualquier profundidad

El operador `//` permite buscar elementos descendientes sin escribir todos los niveles intermedios:

```xpath
//titulo
```

Selecciona todos los elementos `titulo` que haya en el documento. De forma abreviada, `//` equivale a avanzar por el eje `descendant-or-self::node()` y después seleccionar los hijos indicados.

`/` y `//` no son intercambiables: `/biblioteca/libro` describe una relación directa entre niveles; `//libro` busca `libro` en cualquier profundidad.

### Comodines y nodos actuales

| Expresión | Significado |
| :--- | :--- |
| `*` | Cualquier elemento hijo. |
| `@*` | Cualquier atributo del elemento de contexto. |
| `node()` | Cualquier tipo de nodo hijo. |
| `text()` | Los nodos de texto hijos. |
| `.` | El nodo de contexto actual. |
| `..` | El nodo padre del contexto. |

Ejemplos:

```xpath
/biblioteca/*
```

Selecciona todos los elementos hijos de `biblioteca`.

```xpath
//libro/@*
```

Selecciona todos los atributos de los elementos `libro`.

```xpath
//titulo/text()
```

Selecciona los nodos de texto que son hijos directos de los elementos `titulo`. En cambio, `//titulo` selecciona los elementos completos.

## 1.4. Ejes de navegación

Un **eje** especifica la relación entre el nodo de contexto y los nodos que se buscan. La forma general de un paso es:

```text
eje::prueba-de-nodo[predicado]
```

Algunos ejes habituales son:

| Eje | Selecciona |
| :--- | :--- |
| `child` | Los hijos directos. Es el eje predeterminado. |
| `parent` | El padre del nodo de contexto. |
| `self` | El propio nodo de contexto. |
| `descendant` | Todos los descendientes, sin incluir el contexto. |
| `descendant-or-self` | El contexto y todos sus descendientes. |
| `ancestor` | Todos los antepasados del contexto. |
| `ancestor-or-self` | El contexto y todos sus antepasados. |
| `attribute` | Los atributos del elemento de contexto. |
| `following-sibling` | Los hermanos posteriores al contexto. |
| `preceding-sibling` | Los hermanos anteriores al contexto. |

Por ejemplo, estas expresiones seleccionan los mismos atributos:

```xpath
//libro/@id
//libro/attribute::id
```

Y estas dos expresiones seleccionan los elementos `titulo` descendientes de `biblioteca`:

```xpath
/biblioteca//titulo
/biblioteca/descendant::titulo
```

Para las consultas más comunes se suele preferir la abreviatura `/`, `//`, `@`, `.` o `..`; los ejes explícitos resultan útiles cuando se necesita describir una relación concreta.

## 1.5. Predicados: filtrar resultados

Los **predicados** se escriben entre corchetes (`[]`) y filtran los nodos seleccionados por un paso. Pueden comprobar la posición, la existencia de un elemento o atributo, o el valor de un nodo.

### Filtrar por posición

Las posiciones XPath empiezan en **1**:

```xpath
/biblioteca/libro[1]
```

Selecciona el primer `libro` hijo de `biblioteca`.

```xpath
/biblioteca/libro[last()]
```

Selecciona el último `libro` hijo de `biblioteca`.

```xpath
/biblioteca/libro[position() <= 2]
```

Selecciona los dos primeros `libro` hijos de `biblioteca`.

Ten en cuenta la diferencia entre:

```xpath
//libro[1]
(//libro)[1]
```

La primera expresión selecciona cada `libro` que sea el primer hijo `libro` de su padre. La segunda agrupa primero todos los `libro` del documento y selecciona solo el primero de ese conjunto en orden del documento.

### Filtrar por atributos y elementos

El símbolo `@` hace referencia a un atributo:

```xpath
//libro[@id]
```

Selecciona los libros que tienen atributo `id`, independientemente de su valor.

```xpath
//libro[@categoria='programacion']
```

Selecciona los libros cuya categoría es `programacion`.

También se puede filtrar por el contenido de un elemento:

```xpath
//libro[anio = '2022']
```

Selecciona los libros cuyo hijo `anio` tiene el valor de texto `2022`.

```xpath
//libro[precio > 20]
```

Selecciona los libros cuyo precio es numéricamente mayor que `20`. En XPath 1.0, las comparaciones numéricas convierten a número los valores de texto cuando corresponde.

### Combinar condiciones

Dentro de los predicados pueden utilizarse los operadores `and` y `or`, así como la función `not()`:

```xpath
//libro[@categoria='programacion' and precio < 30]
```

Selecciona libros de programación con precio inferior a 30.

```xpath
//libro[not(@categoria)]
```

Selecciona los libros que no tienen atributo `categoria`.

Los operadores de comparación más habituales son `=`, `!=`, `<`, `<=`, `>` y `>=`. Las cadenas de texto se escriben entre comillas simples o dobles. Si el literal contiene ambos tipos de comillas, en XPath 1.0 puede construirse con `concat()`.

## 1.6. Funciones frecuentes

XPath incluye funciones para trabajar con posiciones, texto, nodos y números. Estas son algunas de las más utilizadas en XPath 1.0:

| Función | Uso |
| :--- | :--- |
| `position()` | Devuelve la posición del nodo de contexto en la selección actual. |
| `last()` | Devuelve el número de nodos de la selección actual. |
| `count(ruta)` | Cuenta los nodos seleccionados por `ruta`. |
| `contains(texto, parte)` | Comprueba si `texto` contiene `parte`. |
| `starts-with(texto, prefijo)` | Comprueba si `texto` comienza por `prefijo`. |
| `normalize-space(texto)` | Elimina espacios iniciales y finales y reduce secuencias de espacios a uno. |
| `string-length(texto)` | Devuelve la longitud de un texto. |
| `not(expresion)` | Invierte el valor lógico de `expresion`. |
| `name(nodo)` | Devuelve el nombre cualificado del nodo. |
| `local-name(nodo)` | Devuelve el nombre local del nodo, sin prefijo. |

Ejemplos:

```xpath
count(//libro)
```

Devuelve la cantidad de elementos `libro`.

```xpath
//libro[contains(titulo, 'XML')]
```

Selecciona los libros cuyo título contiene el texto `XML`.

```xpath
//libro[normalize-space(titulo) = 'Aprender XML']
```

Compara el título después de normalizar sus espacios en blanco.

En XPath 1.0, `true()` y `false()` producen valores lógicos. Además, una ruta puede usarse como condición: por ejemplo, `//libro[autor]` selecciona libros que tienen un elemento hijo `autor`.

## 1.7. Ejemplos resueltos

Con el documento de la biblioteca presentado al principio:

| Objetivo | Expresión XPath |
| :--- | :--- |
| Seleccionar el elemento raíz `biblioteca`. | `/biblioteca` |
| Seleccionar todos los libros. | `/biblioteca/libro` |
| Seleccionar todos los títulos, estén donde estén. | `//titulo` |
| Seleccionar el atributo `id` de cada libro. | `/biblioteca/libro/@id` |
| Seleccionar los libros de categoría `novela`. | `/biblioteca/libro[@categoria='novela']` |
| Seleccionar el título del libro con identificador `l1`. | `/biblioteca/libro[@id='l1']/titulo` |
| Seleccionar el precio del último libro. | `/biblioteca/libro[last()]/precio` |
| Contar los libros. | `count(/biblioteca/libro)` |
| Seleccionar los libros con precio superior a 20. | `/biblioteca/libro[precio > 20]` |
| Obtener los textos de todos los títulos. | `/biblioteca/libro/titulo/text()` |

Una expresión de ruta selecciona nodos, no necesariamente el texto visible que contienen. Para seleccionar un elemento `titulo`, se escribe `//titulo`; para seleccionar sus nodos de texto, `//titulo/text()`.

## 1.8. Espacios de nombres

Los nombres de elementos que pertenecen a un **espacio de nombres** deben tratarse teniendo en cuenta su URI. Considera este XML:

```xml
<catalogo xmlns="https://ejemplo.org/libros">
  <libro>
    <titulo>Aprender XPath</titulo>
  </libro>
</catalogo>
```

Aunque en el XML no se vea un prefijo, los elementos están asociados al espacio de nombres predeterminado `https://ejemplo.org/libros`. En XPath 1.0, la expresión `/catalogo/libro` **no** selecciona esos elementos como si no tuvieran espacio de nombres.

Al evaluar XPath, la aplicación debe asociar un prefijo elegido por quien consulta con esa URI. Por ejemplo, si configura `l` para `https://ejemplo.org/libros`, la expresión es:

```xpath
/l:catalogo/l:libro/l:titulo
```

El prefijo usado en XPath no tiene que coincidir con el prefijo (o la ausencia de prefijo) del documento XML; lo importante es que se asocie a la misma URI. La forma de configurar ese mapeo depende del procesador o la aplicación que evalúe XPath.

## 1.9. Errores habituales

* **Confundir `/` con `//`**: `/biblioteca/libro` exige que `libro` sea hijo directo de `biblioteca`; `//libro` permite encontrarlo en cualquier profundidad.
* **Olvidar `@` al seleccionar atributos**: usa `@id`, no `id`, para referirte al atributo `id`.
* **Usar posiciones desde cero**: XPath empieza a contar en `1`, por lo que `[1]` selecciona el primer nodo.
* **Confundir elementos y texto**: `//titulo` selecciona el elemento; `//titulo/text()` selecciona su contenido de texto directo.
* **Ignorar los espacios de nombres**: un elemento con espacio de nombres no se selecciona como un elemento sin espacio de nombres, aunque su nombre local sea igual.
* **Suponer que XPath valida XML**: XPath consulta y selecciona nodos; la validación estructural corresponde a tecnologías como DTD o XML Schema.

## 1.10. Ejercicios propuestos

Utiliza el documento XML del ejemplo de la biblioteca y escribe una expresión XPath para cada objetivo:

1. Seleccionar todos los atributos `categoria`.
2. Seleccionar los libros cuyo año sea anterior a 2000.
3. Seleccionar los títulos de libros de programación.
4. Seleccionar el primer autor.
5. Contar cuántos libros tienen el atributo `id`.
6. Seleccionar los libros cuyo título contiene la palabra `jardín`.

### Soluciones

1. `//libro/@categoria`
2. `//libro[anio < 2000]`
3. `//libro[@categoria='programacion']/titulo`
4. `/biblioteca/libro[1]/autor`
5. `count(//libro[@id])`
6. `//libro[contains(titulo, 'jardín')]`

> **Nota:** Las comparaciones de texto en XPath distinguen mayúsculas de minúsculas. Por eso, la última expresión busca exactamente `jardín` con minúscula inicial.

Con estas expresiones ya puedes recorrer la estructura de un documento XML y localizar sus datos. XPath también es una pieza fundamental de tecnologías de transformación y consulta de XML, como XSLT y XQuery.