---
title: Tutorial DTD (Document Type Definition)
description: Guía completa para definir y validar documentos XML con DTD.
---

En este tutorial se explican los conceptos fundamentales del **Document Type Definition (DTD)** y su formalización.

## 1. Introducción

Un DTD define formalmente la gramática libre de contexto $G = (V, \Sigma, R, S)$ que debe cumplir un documento XML para ser válido.

## 2. Declaración de un DTD externo

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE biblioteca SYSTEM "biblioteca.dtd">
<biblioteca>
  <libro>
    <titulo>El Señor de los Anillos</titulo>
    <autor>J.R.R. Tolkien</autor>
    <anio>1954</anio>
  </libro>
</biblioteca>
```

## 3. Factores de repetición

| Carácter | Descripción | Cardinalidad formal |
| :--- | :--- | :--- |
| `*` | Cero o más veces | $[0, \infty)$ |
| `?` | Cero o una vez | $[0, 1]$ |
| `+` | Una o más veces | $[1, \infty)$ |



## 3. Factores de repetición

| Carácter | Descripción | Cardinalidad formal |
| :--- | :--- | :--- |
| `*` | Cero o más veces | $[0, \infty)$ |
| `?` | Cero o una vez | $[0, 1]$ |
| `+` | Una o más veces | $[1, \infty)$ |