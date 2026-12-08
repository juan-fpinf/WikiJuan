---
title: Definiciones de programación y lenguajes de marcas
description: Glosario de conceptos básicos de programación y lenguajes de marcas.
sidebar:
  label: 4. Definiciones
  order: 4
---

## Hardware y software

| Término | Descripción | Ejemplo |
| :--- | :--- | :--- |
| **Hardware** | Componentes físicos de un ordenador o dispositivo, como el procesador, la memoria, el teclado y la pantalla. | Un procesador (CPU) o un teclado. |
| **Software** | Programas, datos y componentes lógicos que permiten realizar tareas en un ordenador o dispositivo. | Un sistema operativo o un navegador web. |
| **Aplicación** | Programa o conjunto de programas diseñado para ayudar a realizar una tarea concreta. | Un editor de texto para redactar documentos. |
| **CRM** (*Customer Relationship Management*) | Sistema de gestión de relaciones con clientes que ayuda a organizar contactos, comunicaciones y oportunidades de venta. | Una aplicación que registra consultas de clientes y el seguimiento de ventas. |
| **ERP** (*Enterprise Resource Planning*) | Sistema integrado de planificación de recursos empresariales que conecta procesos y datos de áreas como compras, inventario, ventas y contabilidad. | Una aplicación que actualiza el inventario al registrar una compra y su factura. |
| **Programa** | Conjunto de instrucciones que un ordenador puede ejecutar para realizar una tarea. | `print("Hola")`, que muestra un mensaje en Python. |

## Programación y desarrollo

| Término | Descripción | Ejemplo |
| :--- | :--- | :--- |
| **Algoritmo** | Conjunto ordenado y finito de pasos que permite resolver un problema o realizar una tarea. | Leer dos números, sumarlos y mostrar el resultado. |
| **Código fuente** | Texto con instrucciones escrito por una persona en un lenguaje de programación. | `print("Hola")` escrito en un archivo Python. |
| **Compilador** | Programa que traduce código fuente a otra forma ejecutable o intermedia antes de su ejecución. | `javac` traduce un archivo `.java` a bytecode de Java. |
| **Lenguaje de programación** | Lenguaje con el que se expresan instrucciones y algoritmos que pueden procesarse para que un ordenador realice tareas. | Python, Java o JavaScript. |
| **Lenguaje de bajo nivel** | Lenguaje cuyas instrucciones están próximas a las operaciones del procesador y ofrecen poca abstracción respecto al hardware. | El lenguaje máquina y el lenguaje ensamblador. |
| **Lenguaje de alto nivel** | Lenguaje que ofrece abstracciones para expresar instrucciones de forma más cercana a las necesidades de las personas y menos dependiente del hardware. | Python, Java o JavaScript. |
| **API** (*Application Programming Interface*) | Interfaz que define cómo un programa puede solicitar datos o utilizar las funciones de otro programa o servicio. | Una aplicación solicita una lista de libros a `GET /api/libros`. |
| **Biblioteca (librería)** | Colección de código reutilizable que un programa puede utilizar para realizar funciones concretas. | La biblioteca `json` de Python permite procesar datos JSON. |
| **Framework** | Conjunto de herramientas, componentes y convenciones que proporciona una estructura para desarrollar aplicaciones. A diferencia de una biblioteca, suele establecer también cómo se organiza y ejecuta la aplicación. | Astro proporciona una estructura para crear sitios web. |
| **SDK** (*Software Development Kit*) | Conjunto de herramientas, bibliotecas y documentación que facilita el desarrollo para una plataforma o servicio. | Android SDK para desarrollar aplicaciones Android. |
| **Repositorio** | Espacio donde se almacenan y organizan archivos de un proyecto; si utiliza control de versiones, también conserva el historial de cambios. | Un repositorio Git que guarda el código y sus versiones. |

## Documentos y lenguajes de marcas

| Término | Descripción | Ejemplo |
| :--- | :--- | :--- |
| **Documento** | Conjunto organizado de información que puede contener texto, marcas y otros datos. | Una página HTML o un archivo XML. |
| **Lenguaje de marcas** | Lenguaje que utiliza marcas para describir la estructura, el significado o la presentación de partes de un documento. | HTML marca un texto como título con `<h1>`. |
| **Metalenguaje** | Lenguaje que permite definir o describir otros lenguajes. XML puede utilizarse para crear vocabularios de marcado específicos. | Un vocabulario XML que define elementos como `<libro>` y `<autor>`. |
| **Sintaxis** | Reglas que determinan cómo deben escribirse y organizarse las construcciones de un lenguaje. | En XML, una etiqueta abierta como `<titulo>` debe cerrarse con `</titulo>`. |
| **Atributo** | Propiedad escrita en la etiqueta de apertura de un elemento para aportar información adicional. Suele expresarse con un nombre y un valor. | `href="https://example.com"` en `<a href="https://example.com">Enlace</a>`. |
| **Elemento** | Unidad de un documento de marcado formada, normalmente, por una etiqueta de apertura, su contenido y una etiqueta de cierre. | `<p>Hola</p>` es un elemento de párrafo. |
| **Etiqueta** | Marca delimitada por caracteres como `<` y `>` que identifica el inicio o el final de un elemento en HTML o XML. | `<h1>` es una etiqueta de apertura y `</h1>` una de cierre. |
| **HTML** (*HyperText Markup Language*) | Lenguaje de marcado estandarizado para estructurar el contenido de páginas web. | `<h1>Mi página</h1>` crea un encabezado de nivel 1. |
| **Markdown** | Lenguaje de marcado ligero que permite dar formato básico a texto mediante una sintaxis sencilla, como `#` para títulos o `-` para listas. | `# Introducción` representa un encabezado. |
| **XML** (*eXtensible Markup Language*) | Lenguaje de marcado extensible para representar e intercambiar información estructurada mediante elementos y atributos. | `<libro><titulo>El jardín</titulo></libro>`. |
| **CSS** (*Cascading Style Sheets*) | Lenguaje de hojas de estilo utilizado para definir la presentación visual de documentos, especialmente páginas HTML. | `p { color: blue; }` cambia a azul el texto de los párrafos. |
| **Hoja de estilos** | Archivo o conjunto de reglas que determina cómo se presenta visualmente un documento. CSS es una tecnología habitual para crear hojas de estilos. | Un archivo `estilos.css` vinculado a una página HTML. |

## Estructura, validación y procesamiento de XML

| Término | Descripción | Ejemplo |
| :--- | :--- | :--- |
| **DTD** (*Document Type Definition*) | Definición que establece la estructura y las reglas que puede seguir un documento XML. | `<!ELEMENT titulo (#PCDATA)>` declara un elemento de texto `titulo`. |
| **Esquema XSD** (*XML Schema Definition*) | Lenguaje basado en XML que permite definir la estructura, los tipos de datos y las restricciones de un documento XML. | `<xs:element name="titulo" type="xs:string"/>` declara un elemento de texto. |
| **Documento bien formado** | Documento XML que respeta las reglas sintácticas de XML, como tener un único elemento raíz y etiquetas correctamente anidadas y cerradas. | `<libro><titulo>El jardín</titulo></libro>` tiene sus etiquetas correctamente anidadas. |
| **Documento XML válido** | Documento XML bien formado que, además, cumple las reglas de una DTD o un esquema asociado. | Un documento `<libro>` que cumple la DTD que declara sus elementos permitidos. |
| **Validación** | Comprobación de que un documento cumple las reglas definidas por un estándar, una DTD o un esquema. | Comprobar un archivo XML contra su DTD. |
| **Analizador (parser)** | Programa o componente que lee y analiza un documento para comprobar su sintaxis y permitir que otros programas accedan a su contenido. | Un analizador XML lee `libros.xml` y permite consultar sus elementos. |
| **XPath** (*XML Path Language*) | Lenguaje de expresiones para seleccionar nodos y partes de un documento XML. | `/biblioteca/libro/titulo` selecciona los títulos de los libros. |
| **XSLT** (*Extensible Stylesheet Language Transformations*) | Lenguaje para transformar documentos XML en otros documentos o formatos. | Transformar un catálogo XML en una página HTML. |

## Datos y comunicación web

| Término | Descripción | Ejemplo |
| :--- | :--- | :--- |
| **Base de datos** | Conjunto organizado de datos que pueden consultarse, añadirse o modificarse mediante un sistema gestor. | Una tabla `libros` con columnas para título y autor. |
| **JSON** (*JavaScript Object Notation*) | Formato de texto ligero para representar e intercambiar datos estructurados. | `{"titulo":"El jardín","autor":"Ana Pérez"}`. |
| **Protocolo** | Conjunto de reglas que permite que dos o más sistemas se comuniquen e intercambien información. | HTTP define cómo se solicitan y transfieren recursos web. |
| **HTTP** (*HyperText Transfer Protocol*) | Protocolo de comunicación utilizado para solicitar y transferir recursos en la Web. | Una solicitud `GET /libros` pide la lista de libros al servidor. |
| **Cliente** | Programa o dispositivo que solicita datos o servicios a otro sistema, normalmente a un servidor. | Un navegador solicita una página web. |
| **Servidor** | Programa o sistema que proporciona datos o servicios en respuesta a las solicitudes de clientes. | Un servidor web responde enviando un documento HTML. |
| **Frontend** | Parte de una aplicación con la que interactúa directamente la persona usuaria, como la interfaz de una página web. | El formulario de búsqueda que aparece en una página. |
| **Backend** | Parte de una aplicación que se ejecuta en el servidor y suele encargarse de la lógica y el acceso a los datos. | El servicio que busca libros en una base de datos. |
| **Interfaz** | Punto de comunicación entre una persona y un sistema, o entre dos componentes de software. | Un botón de búsqueda o una API. |
| **URL** (*Uniform Resource Locator*) | Dirección que identifica la ubicación de un recurso en una red, como una página o un archivo web. | `https://example.com/libros`. |