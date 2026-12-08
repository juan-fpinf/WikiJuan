---
title: Introducción a la programación
description: Conceptos básicos de algoritmos, programas y lenguajes de programación.
sidebar:
  label: 2. Introducción a la programación
  order: 2
---

## 1. ¿Qué es programar?

Programar consiste en diseñar y escribir instrucciones para que un ordenador realice una tarea. Esas instrucciones forman un **programa** y se expresan mediante un **lenguaje de programación**, siguiendo unas reglas de sintaxis y significado.

Un ordenador ejecuta instrucciones de forma precisa, pero no interpreta nuestras intenciones. Por eso, un programa debe describir los pasos necesarios para resolver un problema y contemplar qué debe ocurrir en cada situación.

## 2. Algoritmos

Un **algoritmo** es una secuencia ordenada y finita de pasos que permite resolver un problema. Antes de escribir código, conviene entender el problema, identificar los datos de entrada y definir el resultado esperado.

Por ejemplo, para calcular el precio final de un producto con descuento:

1. Leer el precio inicial.
2. Leer el porcentaje de descuento.
3. Calcular el importe del descuento.
4. Restarlo al precio inicial.
5. Mostrar el precio final.

Este algoritmo se puede expresar en pseudocódigo:

```text
leer precio
leer descuento
precioFinal = precio - precio * descuento / 100
mostrar precioFinal
```

El **pseudocódigo** describe la lógica de una solución con un lenguaje sencillo, sin depender de la sintaxis de un lenguaje concreto.

## 3. Elementos básicos de un programa

### 3.1. Datos y variables

Los programas reciben, almacenan y modifican datos. Una **variable** es un nombre asociado a un valor que puede utilizarse durante la ejecución del programa.

```python
precio = 80
descuento = 25
precio_final = precio - precio * descuento / 100
print(precio_final)
```

En este ejemplo, `precio` y `descuento` almacenan los valores de entrada, y `precio_final` guarda el resultado. El ejemplo utiliza sintaxis de Python, pero los conceptos son comunes a muchos lenguajes.

Los tipos de datos habituales incluyen:

| Tipo de dato | Ejemplos | Uso |
| :--- | :--- | :--- |
| Entero | `3`, `-12` | Cantidades sin parte decimal. |
| Decimal | `3.14`, `19.99` | Valores con parte decimal. |
| Texto | `"Hola"` | Palabras y cadenas de caracteres. |
| Booleano | `True`, `False` | Valores lógicos: verdadero o falso. |

### 3.2. Operadores

Los **operadores** permiten realizar cálculos y comparar valores. Por ejemplo:

| Categoría | Operadores habituales |
| :--- | :--- |
| Aritméticos | `+`, `-`, `*`, `/` |
| Comparación | `==`, `!=`, `<`, `>`, `<=`, `>=` |
| Lógicos | AND, OR, NOT |

La sintaxis concreta puede variar entre lenguajes. Por ejemplo, Python escribe las operaciones lógicas como `and`, `or` y `not`.

### 3.3. Entrada y salida

La **entrada** es la información que recibe un programa; la **salida** es el resultado que produce. La entrada puede proceder de una persona, un archivo, otro programa o un dispositivo. La salida puede mostrarse en pantalla, guardarse o enviarse a otro sistema.

### 3.4. Estructuras de control

Las estructuras de control determinan el orden en que se ejecutan las instrucciones:

- **Secuencia:** las instrucciones se ejecutan una tras otra.
- **Selección:** se elige qué instrucciones ejecutar según una condición (`if`, por ejemplo).
- **Repetición:** se repiten instrucciones mientras se cumpla una condición o para cada elemento de una colección (`while` o `for`, por ejemplo).

Ejemplo de selección en Python:

```python
if precio_final < 50:
    print("El precio es inferior a 50")
else:
    print("El precio es igual o superior a 50")
```

### 3.5. Funciones

Una **función** agrupa instrucciones que realizan una tarea concreta. Puede recibir datos, llamados **parámetros**, y devolver un resultado. Dividir un programa en funciones facilita su comprensión, reutilización y mantenimiento.

```python
def calcular_precio_final(precio, descuento):
    return precio - precio * descuento / 100
```

## 4. Lenguajes y ejecución

Los lenguajes de programación proporcionan formas estructuradas de expresar algoritmos. Algunos ejemplos son Python, Java, C y JavaScript. Cada lenguaje tiene sus propias reglas, herramientas y ámbitos de uso.

El código escrito por una persona debe procesarse para que el ordenador pueda ejecutarlo. Según el lenguaje y el entorno, este proceso puede incluir un **compilador**, que traduce el código antes de ejecutarlo, un **intérprete**, que lo procesa durante la ejecución, o una combinación de herramientas.

Un error puede aparecer, entre otros motivos, por:

- **Sintaxis incorrecta:** el código no respeta las reglas del lenguaje.
- **Error de ejecución:** el problema aparece mientras el programa se está ejecutando.
- **Error lógico:** el programa se ejecuta, pero el resultado no es el esperado.

Probar el programa con distintos datos y comprobar sus resultados ayuda a detectar estos errores.

## 5. Programación y lenguajes de marcado

Los lenguajes de programación y los lenguajes de marcado cumplen funciones diferentes:

- Un lenguaje de programación expresa instrucciones y algoritmos para procesar datos o realizar tareas.
- Un lenguaje de marcado, como **HTML** o **XML**, utiliza etiquetas para describir la estructura o el significado de la información.

Por ejemplo, un documento XML puede almacenar datos estructurados y un programa puede leerlo, comprobarlo o transformarlo. En este temario estudiaremos lenguajes de marcado y tecnologías relacionadas; conocer los fundamentos de programación ayuda a comprender cómo se procesan y utilizan esos documentos.

## 6. Pasos para resolver un problema

Un proceso básico para desarrollar una solución es:

1. **Comprender el problema:** determinar qué se pide y cuáles son sus límites.
2. **Identificar entradas y salidas:** especificar qué datos se necesitan y qué resultado se espera.
3. **Diseñar el algoritmo:** ordenar los pasos antes de escribir el código.
4. **Implementar la solución:** expresar el algoritmo con un lenguaje de programación.
5. **Probar y corregir:** utilizar casos sencillos y casos límite, y corregir los errores encontrados.
6. **Documentar y mantener:** facilitar que otras personas —o nosotros mismos más adelante— puedan entender y actualizar el programa.

### Ejercicio de repaso

Diseña en pseudocódigo un algoritmo que lea dos números y muestre cuál es el mayor. Antes de escribirlo, decide qué resultado debe producir si ambos números son iguales.