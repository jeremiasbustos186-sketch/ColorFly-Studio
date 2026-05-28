# ColorFly-Studio
** tu estudio de diseño grafico y desarrollo web**

ColorFly Studio es una aplicacion web interactiva y moderna diseñada para la generacion dinamica de paletas de colores aleatorias.  Permite a diseñadores y desarroladores web crear, visualizar y exportar combinaciones cromaticas armoniosas en multiples formatos de manera rapida y fluida.
---
Caracteristicas principales:
- generacion dinamica: cracion de colores completamente aleatorios en un solo click.

- soporte multi-formato: capacidad de alternar fluidamente entre codigos cromaticos en formato "HEX" y "HSL".

- control de escala: selector interactivo de tamaño que permite renderizar paletas de 6, 8 o 9 colores simetricos de forma inmediata.

- diseño 100% responsivo: interfaz construida con metodologias modernas de CSS que se adapta perfectamente a dispositivos moviles, tablets y monitores de escritorio.

- bloqueo de colores (lock system): cada tarjeta cuenta con un boton de candado flotante. al cerrarlo, el color se bloquea en el estado de la aplicacion, permitiendo generar nuevos colores para el resto de la paleta sin perder la tonalidad seleccionada.

- copia al portapapeles en 1-clic: al hacer clic en cualquier tarjeta de color, el codigo (HEX o HSL) se copia automaticamente al portapapeles del sistema.

- feedback UI tactil(toast): implementacion de un sistema interno de notificaciones flotantes "toasts" que avisa visualmente al usuario cuando un color a sido copiado de manera exitosa.

- animaciones e interaccion avanzada: efectos de elevacion, micro-escalado dinamico (hover y active) y desnfoque esmerilado (backdrop-filter) en los controles de bloqueo.

----
decisiones tecnicas y arquitectura

para cumplir con los mas altos estandares se opto por:

-HTML5 semantico: estructura limpia utilizando etiquetas adecuadas (<header>, <main>, <section>,<footer>) garantizando accesibilidad y SEO basico.

- arquitectura de CSS limpia: uso exhaustivo de variables CSS (custom properties) para centralizar la paleta de colores global y los radios de borde. maquetacion principal resuelta mediante CSS grid (auto-fit y mainmax) para asegurar un comportamiento elastico y responsivo sin saturar de media queries.

- manejo de estado en javascript: en lugar de realizar un renderizado ciego, se implemento un array de objetos (currentColors) que actua como "la fuente de la verdad" o estado de la aplicacion. esto permitio que la logica de re-dimensionado (6, 8 o 9) yel bloqueo selectivo (candados) interactuen entre si sin corromper la interfaz de usuario.
----

uso de la inteligencia artificial y evidencia de prompts


----
instalacion y uso local

-clona este repositorio en tu maquina local:
'''bash
- git clone [https://github.com/jeremiasbustos186-sketch/ProyectoM1_JeremiasBustos] 