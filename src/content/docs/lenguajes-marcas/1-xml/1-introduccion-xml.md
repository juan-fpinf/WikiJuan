---
title: 1. Introducción a XML (eXtensible Markup Language)
description: Conceptos fundamentales y sintaxis utilizada para crear documentos XML bien formados.
sidebar:
  label: 1. Introducción a XML
  order: 1
---

![Infografía explicativa de los conceptos básicos de XML](../../../../assets/xml/xml1.jpg)

En este curso de XML se explican los conceptos fundamentales y la sintaxis utilizada para crear documentos XML bien formados.

Este curso de XML es el inicio de una serie de tutoriales en los que estudiaremos diversos aspectos del lenguaje XML y sus tecnologías asociadas: **XSD**, **DTD**, **XPath** y **XSLT**.

## 1. Introducción a XML

**XML** (*eXtensible Markup Language*, Lenguaje de Marcado eXtensible) es un lenguaje de marcado utilizado para el almacenamiento y el intercambio de información estructurada. Ha sido desarrollado por **W3C** (*World Wide Web Consortium*) y está basado en **SGML** (*Standard Generalized Markup Language*, Lenguaje de Marcado Generalizado Estándar).

XML utiliza etiquetas para definir elementos y atributos para proporcionar metadatos adicionales. Estos elementos y atributos pueden anidarse y organizarse de manera jerárquica, lo que permite representar datos complejos de forma estructurada. Al ser un lenguaje extensible, XML permite definir y utilizar etiquetas personalizadas, lo que lo hace altamente adaptable a diferentes necesidades.

XML es un **metalenguaje** (*metalanguage*), por lo tanto, puede ser empleado para definir otros lenguajes. Algunos lenguajes basados en XML son:

* **RSS** (*Really Simple Syndication*, Sindicación Realmente Simple)
* **SVG** (*Scalable Vector Graphics*, Gráficos Vectoriales Escalables)
* **XHTML** (*eXtensible HyperText Markup Language*, Lenguaje de Marcado de Hipertexto eXtensible)
* **SOAP** (*Simple Object Access Protocol*, Protocolo de Acceso a Objetos Simples)
* **GML** (*Geography Markup Language*, Lenguaje de Marcado Geográfico)
* **MathML** (*Mathematical Markup Language*, Lenguaje de Marcado Matemático)

Aunque XML ha sido ampliamente utilizado, su popularidad ha disminuido en los últimos años debido a la adopción de otros formatos de intercambio de datos más eficientes y especializados, como **JSON** (*JavaScript Object Notation*, Notación de Objeto de JavaScript).

### 1.1. Analizador o parser XML

En el ámbito de la programación, cuando se realiza una modificación en la estructura de los datos, es necesario actualizar la tecnología empleada para su extracción y manejo adecuado. Gracias a XML tenemos un enfoque estandarizado para obtener la información necesaria, sin importar cómo esté organizada.

Siguiendo las reglas establecidas por XML, nos aseguramos de acceder a nuestra información de forma sencilla. Esto se debe a la existencia de **analizadores o parsers**, programas capaces de interpretar la sintaxis XML y extraer la información requerida.

Podemos utilizar estos analizadores en nuestros propios programas, evitando así la necesidad de acceder directamente a los archivos XML y reduciendo nuestra carga de trabajo.

### 1.2. Diferencias entre HTML y XML

HTML (*HyperText Markup Language*) y XML (*eXtensible Markup Language*) son dos lenguajes de marcado ampliamente utilizados, pero tienen diferencias significativas en cuanto a su estructura y propósito:

| Aspecto | HTML | XML |
| :--- | :--- | :--- |
| **1. Propósito** (*Purpose*) | Estructurar y presentar contenido web visualmente. | Almacenar y transportar datos estructurados de manera flexible. |
| **2. Sintaxis** (*Syntax*) | Sintaxis predefinida y estándar con reglas específicas para etiquetas y atributos. | Permite crear una sintaxis personalizada y definir etiquetas y atributos propios. |
| **3. Etiquetas** (*Tags*) | Conjunto limitado de etiquetas predefinidas (`<h1>`, `<p>`, `<ul>`, etc.). | No tiene etiquetas predefinidas; el usuario define las suyas según el modelo de datos. |
| **4. Validación** (*Validation*) | Validado automáticamente por los navegadores web para garantizar su interpretación. | Validado mediante **DTD** (*Document Type Definition*) o esquemas **XSD** (*XML Schema*). |
| **5. Presentación** (*Presentation*) | Centrado en la presentación visual mediante hojas de estilo (CSS). | Enfocado en la estructura y organización de los datos, aunque admite hojas de estilo. |
| **6. Uso de atributos** | Utiliza atributos predefinidos (como `src` en `<img>` para indicar la ruta). | Permite definir atributos personalizados según las necesidades de los datos. |

### 1.3. Usos de XML

XML se utiliza en una amplia gama de aplicaciones en la actualidad, desempeñando un papel crucial en diversos aspectos de la gestión de datos y la presentación de información. Algunos de los usos más destacados incluyen:

1. **Mapas del Sitio:** XML es fundamental para crear mapas del sitio (*sitemaps*), esenciales para la optimización en motores de búsqueda (SEO), ya que permiten rastrear un sitio web de manera eficiente (según el protocolo estándar de [Sitemaps.org](https://www.sitemaps.org/)).
2. **Imágenes SVG:** XML se utiliza en el formato de imágenes vectoriales escalables (**SVG**), un estándar para describir gráficos vectoriales en la web que mantienen su resolución a cualquier escala.
3. **Configuraciones y datos de aplicaciones:** Muchas aplicaciones utilizan XML para almacenar configuraciones y datos. Por ejemplo, Microsoft Office utiliza formatos basados en XML para guardar y estructurar documentos de Word (`.docx`), Excel (`.xlsx`) y PowerPoint (`.pptx`).
4. **Servicios Web y APIs:** XML es una opción habitual para el intercambio de datos en servicios web y APIs empresariales. **SOAP** utiliza XML como formato estándar de mensajería estructurada.
5. **RSS Feeds:** **RSS** (*Really Simple Syndication*) es un formato basado en XML para distribuir contenido actualizado regularmente, como entradas de blogs o noticias.
6. **Configuraciones de software y hardware:** En el desarrollo de software y sistemas, XML se emplea para describir archivos de configuración y especificaciones técnicas debido a su flexibilidad jerárquica.
7. **Bases de datos:** Muchos sistemas gestores de bases de datos utilizan XML para exportar e importar datos, facilitando la transferencia de grandes volúmenes de información entre plataformas heterogéneas.

---

Descubre cómo escribir un documento XML desde cero en la siguiente sección: [2. Introducción a DTD](/temario-virtual-LLMM/6-dtd/2-dtd_introducci/).