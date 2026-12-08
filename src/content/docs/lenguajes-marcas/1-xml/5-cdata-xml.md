---
title: "5. Secciones CDATA en XML"
description: "Uso de secciones CDATA para incluir bloques de texto o código con caracteres especiales sin que sean interpretados por el analizador XML."
sidebar:
  label: "5. Secciones CDATA"
  order: 5
---

Una **sección CDATA** (*Character Data*, Datos de Caracteres) se utiliza para incluir contenido que tiene caracteres especiales (como un bloque de código HTML que contiene caracteres como `<`, `>`, `&`, etc.) sin que se interpreten como marcado XML por el analizador (*parser*).

La sintaxis es la siguiente:

```xml
<![CDATA[ Contenido que debe ser tratado como datos ]]>
```

Dentro de la sección CDATA, puedes insertar cualquier tipo de contenido, incluyendo texto, etiquetas XML/HTML u otros caracteres especiales. El contenido dentro de la sección CDATA se considera como texto sin formato y no se procesa como marcado XML (con la única excepción de la secuencia de cierre `]]>`).

Ejemplo de cómo utilizar una sección CDATA en XML:

```xml
<documento>
  <titulo>Documento con código HTML</titulo>
  <contenido>
    <![CDATA[
      <h1>Título de la página</h1>
      <p>Este es un párrafo de ejemplo.</p>
      <ul>
        <li>Elemento 1</li>
        <li>Elemento 2</li>
        <li>Elemento 3</li>
      </ul>
    ]]>
  </contenido>
</documento>
```

En este ejemplo, la etiqueta `<contenido>` utiliza una sección CDATA para incluir código HTML en su interior. El contenido dentro de la sección CDATA no se interpretará como marcado XML, por lo que el código HTML se conservará tal cual como datos de texto.

---

En la sección siguiente veremos cómo los documentos XML bien formados y válidos son fundamentales para garantizar la integridad y consistencia de la información: [1. Documentos XML bien formados y válidos](/temario-virtual-LLMM/6-dtd/1-xml_bien_formados_validos/).