# Ejercicios de Estrategia GTO de Turn y River 100

# Introducción

Hola, soy Nanapoke.

Creo **materiales educativos en formato de ejercicios prácticos** centrados en el tema "Mentalidad de Póker × Negocios".
El método Nanapoke es simple:
- Aislar y centrarse en situaciones de nicho.
- Sistematizar y organizar los conceptos.
- Internalizarlos resolviendo un gran volumen de problemas.

Al adherirme a estos tres principios, diseño mis materiales no solo para la "lectura" pasiva, sino como **ejercicios prácticos y orientados a la acción para aprender resolviendo.**
Mi misión es proporcionar un espacio donde puedas forjar el póker en un "arma de pensamiento".

---

### ¿Ganas en el Flop, pero Pierdes en el Turn/River?

Has aprendido la estrategia de flop y puedes hacer C-bet con confianza. Sin embargo, por alguna razón, cometes errores en el turn y el river, donde los botes se hacen más grandes, y pierdes las ganancias acumuladas... Muchos jugadores intermedios se topan con este muro de las "calles finales malditas".

¿Te suena alguna de estas experiencias?

- "Después de apostar en el flop, cayó una carta aterradora en el turn y me quedé paralizado..."
- "Dudé si apostar en el river, pasé y mi oponente me faroleó..."
- "A regañadientes me retiré con una mano que podría haber ganado ante una gran apuesta de river de mi oponente..."

La raíz de estos problemas radica en ver el póker como "puntos calle por calle". Al pensar en el flop como el flop, el turn como el turn, y así sucesivamente, no puedes construir una historia coherente, y tu estrategia se desmorona a mitad de camino.

Los jugadores avanzados predicen múltiples escenarios hasta el river desde el flop y planifican en consecuencia. Este libro, "Ejercicios de Estrategia GTO de Turn y River 100", fue creado para instalar en ti ese "pensamiento que abarca múltiples calles".

En este libro, profundizaremos en cómo GTO (Estrategia Óptima de Teoría de Juegos) deriva soluciones óptimas de manera matemática y lógica en el clímax del juego: el turn y el river.

- **Capítulo 1: Estrategia Básica del Turn:** Clasifica el impacto de la carta del turn en el juego y aprende el pensamiento GTO detrás del doble barril (segunda apuesta) y las probe bets.
- **Capítulo 2: Estrategia Básica del River:** Domina las apuestas de valor para maximizar el bote, los faroles precisos para hacer que tu oponente se retire y las técnicas de "cazafaroles" para detectar los faroles de tu oponente en el clímax del póker: el river.
- **Capítulo 3: Planificación Multi-calle:** Aprende cómo las acciones del flop influyen en las estrategias del turn y el river, y cómo construir una línea coherente.

Al finalizar este ejercicio, ya no temerás las cartas del turn o del river. Habrás adquirido la capacidad de ver desde el flop hasta el final del river y construir una historia lógica y coherente. Esta será una habilidad decisiva que te transformará de un jugador que solo domina el "flop" a un jugador que puede "dominar el bote hasta el final".

Ahora, comencemos el viaje al mundo de las calles finales, la verdadera esencia del póker.

---

También publico artículos y cuestionarios, con el objetivo de crear una de las mayores colecciones de preguntas de póker en Japón. Por favor, siéntete libre de echarles un vistazo:
- 📘 [Lista de Libros en Kindle](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3A%E3%83%8A%E3%83%8A%E3%83%9D%E3%82%B1)
- 📝 [Artículos en note](https://note.com/7poke_poker)
- 🐦 [Twitter (@7poke_poker)](https://twitter.com/7poke_poker)

Ahora, empecemos.

## Capítulo 1: Estrategia Básica del Turn

El flop es solo el comienzo del póker. La verdadera batalla comienza en el turn, donde el bote se infla y los rangos de los jugadores comienzan a definirse. El turn no es solo "la siguiente carta"; es una calle extremadamente estratégica donde se decide si continuar la historia iniciada en el flop o comenzar una nueva.

Muchos jugadores se quedan paralizados después de hacer una C-bet en el flop, sin saber qué hacer en el turn. Como resultado, terminan jugando de manera inconsistente, lo que le da a su oponente una oportunidad de explotarlos. GTO (Estrategia Óptima de Teoría de Juegos) proporciona una guía extremadamente lógica y consistente en este punto de inflexión que es el turn.

En este capítulo, desentrañaremos la estrategia GTO del turn desde la perspectiva tanto del agresor pre-flop (PFR) como del que igualó.

1.  **Doble Barril del Agresor Pre-flop:** Después de hacer una C-bet en el flop, ¿deberías hacer una segunda apuesta (doble barril) en el turn o pasar? Aprende los criterios de decisión a partir de la naturaleza de la carta del turn y la interacción con el rango del oponente.
2.  **Tipos de Cartas del Turn y Cambios en la Estrategia:** La carta que cae en el turn puede cambiar drásticamente el curso del juego. Overcards, cartas que completan proyectos, cartas irrelevantes (rags). Comprende el impacto de cada tipo de carta en tu estrategia.
3.  **Probe Bets y Check-raises desde OOP:** Domina armas más avanzadas del turn, como las "probe bets" (apuestas de sondeo) desde fuera de posición (OOP) después de que ambos pasaron en el flop, o los "check-raises" para contrarrestar las apuestas del oponente.

Al dominar este capítulo, ya no temerás la carta del turn. Podrás incorporar cualquier carta que caiga en tu estrategia y elegir la acción óptima para dominar el bote.

---

### 1-1: Doble Barril del Agresor Pre-flop

Has hecho una C-bet en el flop y tu oponente ha igualado. La decisión de hacer una segunda apuesta, es decir, un "doble barril", en el turn es un problema que atormenta a muchos jugadores. GTO resuelve esta decisión de manera extremadamente simple, desde la perspectiva de "a qué rango favorece la carta del turn".

Los principios básicos son los siguientes:

- **Si cae una carta favorable a tu rango:** Continúa apostando agresivamente. Por ejemplo, si el flop es un board centrado en cartas bajas o medias, y en el turn cae una overcard como un A o un K. Estas cartas son comunes en tu rango como raiser pre-flop, pero menos comunes en el rango de tu oponente que igualó, por lo que te favorecen.

- **Si cae una carta favorable al rango de tu oponente:** Reduce la frecuencia de apuestas y a menudo elige pasar. Por ejemplo, si el flop es un board seco como K-7-2, y en el turn cae una carta media como un T o un 9. Estas cartas pueden fortalecer el rango de tu oponente que igualó en el flop (pares medios o conectores del mismo palo). El PFR debería reducir significativamente la frecuencia de apuestas.

La selección de manos al hacer un doble barril también es crucial. Apostar con manos de valor (par superior fuerte, overpairs, sets, etc.) es obvio, pero solo eso te hará predecible. GTO construye una estrategia equilibrada e impredecible al incluir manos de proyecto y manos con "bloqueadores" que bloquean las manos fuertes del oponente como faroles en el rango de apuestas.

En esta sección, a través de ejercicios específicos, internalizarás los criterios para decidir si hacer o no un doble barril.

#### 【Ejercicio 1】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** T♠ 6♣ 2♦. La BB pasa, tú haces C-bet, y la BB iguala.
- **Turn:** K♥
- **Acción:** La BB pasa. ¿Cuál es tu acción óptima?
   ① Apostar con alta frecuencia (doble barril)
   ② Pasar con alta frecuencia
   ③ Siempre pasar

> **Respuesta:** ① Apostar con alta frecuencia (doble barril)
> **Explicación:** La K♥ que cae en el turn es una carta muy favorable para tu rango como agresor pre-flop. Tu rango contiene muchas manos como AK, KQ, KJ, mientras que el rango de igualar de la BB contiene menos de estas manos. Cuando cae una overcard así en el turn, GTO recomienda hacer un doble barril agresivamente. No solo obtienes valor con manos Kx fuertes, sino que también funciona como un farol para hacer que los pares débiles (6x, pares de mano) y los proyectos de tu oponente que igualaron la C-bet del flop se retiren.

#### 【Ejercicio 2】
- **Situación:** 6-max, 100BB. Abres desde MP, la BB iguala.
- **Flop:** K♦ 8♠ 3♣. La BB pasa, tú haces C-bet, y la BB iguala.
- **Turn:** 7♥
- **Acción:** La BB pasa. Tu mano es A♠ Q♠. ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Retirarse

> **Respuesta:** ① Apostar (doble barril)
> **Explicación:** Tu mano es A-alto y no conectó ni en el flop ni en el turn. Sin embargo, esta es una excelente oportunidad para un farol de doble barril. El board K-alto del flop te era favorable, e hiciste C-bet. El 7♥ que cayó en el turn es relativamente irrelevante (rag) y no cambia mucho la situación. El rango de tu oponente que igualó la C-bet del flop se centra en Kx débil, 8x o pares de mano (99-JJ, etc.). Tu apuesta puede presionar a estas manos y hacer que se retiren. Además, tu mano tiene muy poco valor de showdown, por lo que ir a por el bote con un farol es la jugada de mayor valor esperado.

#### 【Ejercicio 3】
- **Situación:** 9-max, 100BB. Abres desde UTG, el BTN iguala.
- **Flop:** A♥ T♦ 4♠. Tú haces C-bet, y el BTN iguala.
- **Turn:** 3♣
- **Acción:** Estás fuera de posición (OOP). Tu mano es K♠ K♣. ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Retirarse

> **Respuesta:** ② Pasar
> **Explicación:** Tienes un overpair fuerte, pero la estrategia del turn después de hacer C-bet y ser igualado debe ser cautelosa. Especialmente cuando cae una carta irrelevante (rag) en el turn, tu KK ya no es abrumadoramente ventajoso contra el rango de tu oponente que igualó la C-bet del flop (Ax o sets, dos pares). Si apuestas, solo te igualarán manos más fuertes que la tuya, y las manos débiles se retirarán. En GTO, se recomienda pasar en una situación así para controlar el bote. Si tu oponente apuesta, igualas (check/call) y te preparas para la decisión del river.

#### 【Ejercicio 4】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** 9♠ 8♠ 5♦. Tú haces C-bet, y la BB iguala.
- **Turn:** T♥
- **Acción:** La BB pasa. Tu mano es A♠ 2♠ (proyecto de color nut). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Apostar poco

> **Respuesta:** ① Apostar (doble barril)
> **Explicación:** El flop era húmedo, e hiciste C-bet de semi-farol con tu proyecto de color nut. En el turn cayó el T♥, lo que también abrió la posibilidad de una escalera. Tu mano sigue siendo un proyecto fuerte con alta equidad. En GTO, se recomienda hacer un doble barril agresivamente con manos de proyecto tan fuertes. Al apostar, puedes hacer que los pares débiles y los proyectos de tu oponente se retiren (fold equity), y si te igualan, tienes la oportunidad de completar tu color en el river y ganar el bote. Pasar es una jugada pasiva que le da a tu oponente una carta gratis.

#### 【Ejercicio 5】
- **Situación:** 9-max, 100BB. Abres desde el CO, la BB iguala.
- **Flop:** Q♣ 7♦ 2♣. Tú haces C-bet, y la BB iguala.
- **Turn:** 8♠
- **Acción:** La BB pasa. Tu mano es A♠ Q♥ (par superior, kicker superior). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Ir all-in

> **Respuesta:** ① Apostar (doble barril)
> **Explicación:** Tienes una mano fuerte, par superior, kicker superior. El 8♠ que cayó en el turn es una carta relativamente segura. El rango de tu oponente que igualó la C-bet del flop incluye Qx débil, 7x, pares de mano y proyectos de color de trébol. Tu apuesta puede extraer valor de estas manos. Es especialmente importante presionar a los proyectos de color y hacer que paguen un precio alto (protección). Quieres evitar pasar y darle a tu oponente la oportunidad de completar su proyecto a bajo costo.

#### 【Ejercicio 6】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** J♥ T♥ 6♠. Tú haces C-bet, y la BB iguala.
- **Turn:** 9♥
- **Acción:** La BB pasa. Tu mano es A♠ K♠. ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Retirarse

> **Respuesta:** ② Pasar
> **Explicación:** El flop era húmedo, e hiciste C-bet de farol. Sin embargo, en el turn cayó el 9♥, lo que hizo que el board fuera aún más peligroso. Se completó un color y se abrieron muchos proyectos de escalera. Esta carta es claramente favorable al rango de igualar de la BB. Tu mano AK no tiene ningún valor de showdown, y continuar con un farol es demasiado arriesgado. En GTO, en una situación así, es óptimo simplemente pasar y rendirse, controlando el bote (check/fold).

#### 【Ejercicio 7】
- **Situación:** 9-max, 100BB. Abres desde MP, el BTN iguala.
- **Flop:** 8♠ 7♣ 4♦. Tú haces C-bet, y el BTN iguala.
- **Turn:** A♥
- **Acción:** Estás fuera de posición (OOP). ¿Cuál es tu acción óptima?
   ① Apostar con alta frecuencia (doble barril)
   ② Pasar con alta frecuencia
   ③ Siempre apostar

> **Respuesta:** ① Apostar con alta frecuencia (doble barril)
> **Explicación:** Esta es la misma lógica que en el Ejercicio 1. La A♥ que cae en el turn es una carta muy favorable para tu rango como agresor pre-flop (ventaja de rango). Aunque estás OOP, esta carta justifica tu doble barril. Tu rango contiene muchas manos Ax, y puedes apostar por valor con ellas. Además, incluso con manos que no tienen Ax (p. ej., KK, QQ, proyectos), puedes usar la A♥ como escudo para hacer faroles, lo que es muy efectivo. Tu oponente se verá obligado a retirarse con muchas manos por temor al A.

#### 【Ejercicio 8】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** K♠ Q♦ 5♣. Tú haces C-bet, y la BB iguala.
- **Turn:** J♥
- **Acción:** La BB pasa. Tu mano es A♠ T♠ (escalera nut). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Apostar poco

> **Respuesta:** ① Apostar (doble barril)
> **Explicación:** Has conectado la escalera nut en el turn. Esta es una excelente oportunidad para una apuesta de valor. El rango de tu oponente que igualó la C-bet del flop incluye Kx, Qx, Jx, así como varios proyectos. Estas manos son las segundas mejores después de tu escalera y es probable que igualen tu apuesta. Aunque pasar y jugar lento es una opción, el board aún tiene potencial de proyecto de color, y es mejor apostar para construir el bote y protegerte. Esta es la estrategia GTO básica.

#### 【Ejercicio 9】
- **Situación:** 9-max, 100BB. Abres desde el CO, la BB iguala.
- **Flop:** A♦ 8♣ 3♦. Tú haces C-bet, y la BB iguala.
- **Turn:** T♠
- **Acción:** La BB pasa. Tu mano es K♠ J♠. ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Retirarse

> **Respuesta:** ② Pasar
> **Explicación:** Hiciste C-bet en el flop con una mano con potencial backdoor, pero no conectaste nada en el turn. El T♠ que cayó en el turn es una carta irrelevante (rag) que no cambia mucho la situación del board. Continuar con un farol de doble barril en una situación así no es rentable. Tu oponente probablemente igualó la C-bet del flop con Ax, 8x o un proyecto de color de diamantes, y es poco probable que se retire ante tu apuesta. En GTO, con manos de baja equidad como esta, es óptimo pasar y aspirar al showdown o decidir después de la acción del oponente en el river (check/fold).

#### 【Ejercicio 10】
- **Situación:** 6-max, 100BB. Abres desde MP, la BB iguala.
- **Flop:** 7♠ 6♣ 2♥. Tú haces C-bet, y la BB iguala.
- **Turn:** 5♦
- **Acción:** La BB pasa. Tu mano es T♠ T♣ (overpair). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Ir all-in

> **Respuesta:** ② Pasar
> **Explicación:** El flop era un board seco, pero el 5♦ que cayó en el turn hizo que el board fuera muy húmedo. Se abrieron muchos proyectos de escalera, y el rango de igualar de tu oponente (87s, 98s, 56s, etc.) podría haberse fortalecido significativamente. Tu overpair TT era fuerte en el flop, pero ahora es una mano muy vulnerable. Si apuestas aquí, solo te igualarán manos más fuertes que la tuya (escaleras, dos pares), y te enfrentarás a una batalla 50/50 contra manos de proyecto. En GTO, cuando cae una carta tan peligrosa en el turn, es una decisión prudente pasar para controlar el bote.

### 1-2: Tipos de Cartas del Turn y Cambios en la Estrategia

El núcleo de la estrategia del turn radica en la capacidad de leer con precisión cómo la cuarta carta ha cambiado la textura del board y la dinámica de poder de los rangos de ambos jugadores. Las cartas del turn se pueden clasificar en tres tipos principales. ¿Cómo ajusta GTO su estrategia cuando cae cada tipo de carta?

1.  **Overcard:** Una carta de rango superior a la carta más alta del flop (p. ej., K en un flop T-6-2). Esto generalmente favorece al agresor pre-flop (PFR). El rango del PFR contiene muchas cartas broadway, por lo que es más probable que haya conectado esta carta que el oponente que igualó. Por lo tanto, el PFR puede aumentar su frecuencia de apuestas.
2.  **Carta que completa un proyecto:** Una carta que completa un proyecto que existía en el flop (p. ej., 9♥ en un flop K♥T♥6♠). Esto generalmente favorece al que igualó en el flop. Especialmente los jugadores que igualaron con un rango amplio, como la BB, tienen muchas manos del mismo palo y conectores, por lo que es más probable que hayan completado su proyecto. El PFR debería reducir significativamente su frecuencia de apuestas.
3.  **Carta irrelevante / Blanca (Rag / Blank):** Una carta de rango bajo que apenas afecta la textura del board (p. ej., 2 en un flop K-8-3). En este caso, la dinámica de poder del flop se mantiene. El PFR puede continuar con su estrategia del flop, pero debe ajustar la frecuencia de farol, etc., considerando el hecho de que el oponente igualó la C-bet del flop.

En esta sección, practicarás cómo identificar el tipo de carta del turn y ajustar tu estrategia de apuestas (frecuencia, tamaño, selección de manos) de manera flexible. Esta habilidad es la base para comprender sistemáticamente el juego del turn.

#### 【Ejercicio 11】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** 8♠ 7♦ 3♣. Tú haces C-bet, y la BB iguala.
- **Turn:** A♥ (overcard)
- **Acción:** La BB pasa. Tu mano es Q♠ J♠. ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Retirarse

> **Respuesta:** ① Apostar (doble barril)
> **Explicación:** En el turn cayó el A♥, una carta más alta que la carta más alta del flop. Esta overcard es favorable a tu rango (que contiene muchos Ax) y desfavorable al rango de la BB (que a menudo habría hecho 3-bet con Ax). Tu mano QJ no ha conectado, pero esta es una excelente oportunidad para usar esta "carta de miedo" (scare card) para farolear. Es probable que tu oponente se retire, incluso si tiene pares como 8x o 7x, por temor al A. En GTO, los faroles en cartas del turn favorables son muy rentables.

#### 【Ejercicio 12】
- **Situación:** 6-max, 100BB. Abres desde el CO, la BB iguala.
- **Flop:** K♥ T♥ 5♠. Tú haces C-bet, y la BB iguala.
- **Turn:** 9♥ (carta que completa el color)
- **Acción:** La BB pasa. Tu mano es A♠ K♣ (par superior). ¿Cuál es tu acción óptima?
   ① Apostar (apuesta de valor)
   ② Pasar
   ③ Apostar poco

> **Respuesta:** ② Pasar
> **Explicación:** En el turn cayó el 9♥, completando el color. Esta carta es muy favorable al rango de la BB que igualó en el flop. Como la BB iguala con muchas manos del mismo palo con corazones, es muy probable que haya completado un color. Tu par superior es fuerte, pero ya no es una mano de nivel nut. Si apuestas aquí, corres el riesgo de que tu oponente te resuba con un color y sufras una gran pérdida. En GTO, cuando cae una carta tan peligrosa, pasar para controlar el bote es la jugada estándar.

#### 【Ejercicio 13】
- **Situación:** 9-max, 100BB. Abres desde MP, el BTN iguala.
- **Flop:** Q♦ 8♠ 4♦. Tú haces C-bet, y el BTN iguala.
- **Turn:** 2♣ (carta irrelevante)
- **Acción:** Estás fuera de posición (OOP). Tu mano es A♠ A♣. ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Apostar poco

> **Respuesta:** ① Apostar (doble barril)
> **Explicación:** El 2♣ que cayó en el turn es una carta irrelevante (rag) que apenas afecta la textura del board. La dinámica de poder del flop se mantiene. Tienes un overpair fuerte, AA, y apostaste en el flop y te igualaron. El rango de tu oponente incluye Qx, 8x, pares de mano y proyectos de color de diamantes. Tu apuesta puede extraer valor de estas manos y, al mismo tiempo, protegerte contra los proyectos. Hay pocas razones para pasar, y deberías continuar apostando por valor.

#### 【Ejercicio 14】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** J♠ T♦ 6♣. Tú haces C-bet, y la BB iguala.
- **Turn:** Q♥ (carta que completa la escalera)
- **Acción:** La BB pasa. Tu mano es K♠ K♣ (overpair). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Ir all-in

> **Respuesta:** ② Pasar
> **Explicación:** En el turn cayó el Q♥, completando escaleras como 98 o AK. Esta carta puede fortalecer el rango de la BB que igualó en el flop. Tu overpair KK es fuerte, pero si tu oponente ha completado una escalera, corres el riesgo de perder un bote grande. En GTO, cuando cae una carta que puede completar un proyecto, es prudente pasar y ver qué hace tu oponente. Si tu oponente también pasa, puedes considerar una apuesta de valor en el river.

#### 【Ejercicio 15】
- **Situación:** 9-max, 100BB. Abres desde UTG, la BB iguala.
- **Flop:** 9♣ 5♠ 2♣. Tú haces C-bet, y la BB iguala.
- **Turn:** A♦ (overcard)
- **Acción:** La BB pasa. Tu mano es 7♠ 7♥ (par de mano). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Retirarse

> **Respuesta:** ② Pasar
> **Explicación:** En el turn cayó el A♦, una overcard. Esto generalmente es favorable para el PFR, pero para tu mano 77, es una "carta de miedo" (scare card). El rango de tu oponente contiene muchas manos Ax, y es posible que hayan conectado el par superior en el turn. Tu mano 77 ya no tiene un valor de showdown confiable, y si apuestas, solo te igualarán manos Ax. Como farol, es poco probable que funcione, por lo que en GTO, pasar para controlar el bote y considerar retirarse si tu oponente apuesta es la línea estándar (check/fold).

#### 【Ejercicio 16】
- **Situación:** 6-max, 100BB. Abres desde la SB, la BB iguala.
- **Flop:** T♥ 8♦ 4♠. Tú haces C-bet, y la BB iguala.
- **Turn:** 9♣ (carta que completa la escalera)
- **Acción:** Estás fuera de posición (OOP). Tu mano es J♠ J♣ (overpair). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Apostar poco

> **Respuesta:** ② Pasar
> **Explicación:** En el turn cayó el 9♣, completando escaleras como QJ o J7. Esta carta fortalece el amplio rango de igualar de la BB. Tienes un overpair, pero continuar apostando desde OOP contra esta carta peligrosa es arriesgado. Al pasar, puedes sondear el rango de tu oponente. Si tu oponente apuesta, tu JJ es lo suficientemente fuerte como para igualar como cazafaroles. Si tu oponente también pasa, puedes apostar por valor en el river. Pasar es la opción más flexible.

#### 【Ejercicio 17】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** K♠ 8♠ 5♦. Tú haces C-bet, y la BB iguala.
- **Turn:** 2♠ (carta que completa el color)
- **Acción:** La BB pasa. Tu mano es A♠ T♠ (color nut). ¿Cuál es tu acción óptima?
   ① Apostar (tamaño grande)
   ② Pasar (slow play)
   ③ Apostar poco

> **Respuesta:** ① Apostar (tamaño grande)
> **Explicación:** Has completado el color nut en el turn. Si tu oponente pasa, esta es una excelente oportunidad para una apuesta de valor. El rango de tu oponente probablemente incluye colores débiles (p. ej., Q♠J♠), dos pares, sets y Kx. Estas manos son propensas a igualar tu apuesta. Aunque pasar y jugar lento es una opción, para evitar el riesgo de que tu oponente complete un full house con una carta gratis, GTO recomienda hacer una apuesta grande en una situación así.

#### 【Ejercicio 18】
- **Situación:** 6-max, 100BB. Abres desde MP, el BTN iguala.
- **Flop:** Q♥ J♦ 5♣. Tú haces C-bet, y el BTN iguala.
- **Turn:** K♠ (overcard/carta que completa la escalera)
- **Acción:** Estás fuera de posición (OOP). Tu mano es A♠ T♠ (escalera nut). ¿Cuál es tu acción óptima?
   ① Apostar (tamaño grande)
   ② Pasar
   ③ Apostar poco

> **Respuesta:** ② Pasar
> **Explicación:** Has completado la escalera nut en el turn, pero la situación es compleja. El K♠ que cayó en el turn completa tu escalera, pero también fortalece las manos como AK, KQ, KJ en el rango de tu oponente a par superior o dos pares. Si apuestas desde OOP, tu oponente puede leer fácilmente tu mano, y es probable que las manos más débiles que la tuya se retiren, mientras que solo las manos más fuertes (sets, etc.) te den acción. En GTO, en una situación así, se elige pasar para inducir faroles de tu oponente o para que apueste con una mano débil, y luego hacer check-raise, buscando una línea más avanzada.

#### 【Ejercicio 19】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** 9♦ 8♣ 4♠. Tú haces C-bet, y la BB iguala.
- **Turn:** 3♦ (carta irrelevante)
- **Acción:** La BB pasa. Tu mano es A♠ K♠. ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Retirarse

> **Respuesta:** ② Pasar
> **Explicación:** Hiciste C-bet de farol en el flop y te igualaron. El 3♦ que cayó en el turn es una carta irrelevante (rag) que no cambia mucho la situación. Sin embargo, el hecho de que tu oponente igualara la apuesta del flop sugiere que tiene algún par (9x, 8x, par de mano) o un proyecto fuerte. En una situación así, es poco probable que un segundo farol tenga éxito. Tu mano aún tiene algo de valor de showdown (A-alto), por lo que pasar y ver el river gratis es la jugada de mayor valor esperado (check/check down).

#### 【Ejercicio 20】
- **Situación:** 6-max, 100BB. Abres desde el CO, la BB iguala.
- **Flop:** T♠ 9♠ 6♥. Tú haces C-bet, y la BB iguala.
- **Turn:** T♣ (carta con par)
- **Acción:** La BB pasa. Tu mano es A♠ K♠ (proyecto de color nut). ¿Cuál es tu acción óptima?
   ① Apostar (doble barril)
   ② Pasar
   ③ Ir all-in

> **Respuesta:** ① Apostar (doble barril)
> **Explicación:** En el turn, el board se emparejó. Esto fortalece las manos Tx en el rango de tu oponente a tríos, mientras que reduce ligeramente la equidad de tu proyecto de color (porque tu oponente podría hacer un full house). Sin embargo, tu proyecto de color nut sigue siendo un semi-farol muy fuerte. Al apostar, puedes hacer que las manos 9x o 6x de tu oponente se retiren. Además, si tu oponente tiene Tx, aún puedes ganar si completas tu color en el river. Pasar le daría la iniciativa a tu oponente, por lo que continuar apostando agresivamente es la jugada GTO.

### 1-3: Probe Bets y Check-raises desde OOP

En las secciones anteriores, hemos analizado principalmente la estrategia del turn desde la perspectiva del agresor pre-flop (PFR). Sin embargo, si eres el que igualó y estás fuera de posición (OOP), el turn puede ser una excelente oportunidad para recuperar la iniciativa.

Supongamos que el PFR no hizo C-bet en el flop y eligió pasar. En ese momento, el PFR ha dado la información de que "su rango no es tan fuerte". Atacando esta debilidad, la acción de apostar primero desde OOP se llama "probe bet" (apuesta de sondeo) o "donk bet" (apuesta de burro). (Aunque estrictamente hablando, la apuesta desde OOP en el flop se suele llamar donk bet, esta acción en el turn tiene una naturaleza similar).

El propósito de una probe bet es llevarse el bote que el PFR ha abandonado. En GTO, se hacen probe bets con las siguientes manos:

- **Manos de valor fino:** Pares débiles, etc., que probablemente perderían en el showdown si pasas, pero que pueden hacer que el A-alto de tu oponente se retire o que te igualen si apuestas.
- **Semi-faroles:** Manos de proyecto. Buscas tanto la fold equity (hacer que tu oponente se retire) como la equidad para completar tu proyecto.

Por otro lado, supongamos que pasaste en el flop, el PFR hizo C-bet, y tú igualaste para llegar al turn. Si pasas en el turn y el PFR hace un doble barril, hacer un "check-raise" aquí también es un arma poderosa. Un check-raise en el turn ejerce una presión significativa sobre tu oponente porque el bote ya es más grande que en el flop.

En esta sección, dominarás el uso de estas dos armas, probe bets y check-raises, para tomar la iniciativa desde OOP.

#### 【Ejercicio 21】
- **Situación:** 9-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Flop:** 8♠ 7♦ 3♣. Ambos pasan.
- **Turn:** K♥
- **Acción:** Estás fuera de posición (OOP). ¿Cuál es tu acción óptima?
   ① Pasar
   ② Apostar (probe bet)
   ③ Retirarse

> **Respuesta:** ① Pasar
> **Explicación:** Dado que el BTN pasó en el flop, se asume que su rango es débil. Sin embargo, la K♥ que cayó en el turn es una carta muy favorable para el rango del BTN. Su rango que pasó en el flop aún contiene muchas manos Kx. Si haces una probe bet aquí, es probable que te igualen o te resuban con manos Kx fuertes, lo que te pondría en una situación muy desfavorable. En GTO, cuando cae una carta favorable al PFR en el turn, se recomienda pasar y jugar con cautela desde OOP.

#### 【Ejercicio 22】
- **Situación:** 6-max, 100BB. Estás en la BB. El CO abre, y tú igualas.
- **Flop:** K♥ T♥ 5♠. Ambos pasan.
- **Turn:** 4♣
- **Acción:** Estás fuera de posición (OOP). Tu mano es 6♠ 6♣. ¿Cuál es tu acción óptima?
   ① Pasar
   ② Apostar (probe bet)
   ③ Retirarse

> **Respuesta:** ② Apostar (probe bet)
> **Explicación:** Dado que el CO pasó en el flop, la probabilidad de que su rango contenga Kx o T♥ fuertes disminuye. El 4♣ que cayó en el turn es una carta irrelevante (rag) que no cambia mucho la situación. Tu mano 66 es un par vulnerable con valor de showdown, pero es una excelente candidata para una probe bet. Al apostar, puedes hacer que las overcards de tu oponente como A-alto o QJ se retiren y ganar el bote. Esta es una apuesta que combina valor fino y protección.

#### 【Ejercicio 23】
- **Situación:** 9-max, 100BB. Estás en la BB. MP abre, y tú igualas.
- **Flop:** Q♦ 8♠ 4♦. MP hace C-bet, y tú igualas.
- **Turn:** A♣
- **Acción:** Tú pasas. MP apuesta. Tu mano es K♦ J♦ (proyecto de color).
- **¿Cuál es tu elección óptima?**
   ① Retirarse
   ② Igualar
   ③ Check-raise

> **Respuesta:** ② Igualar
> **Explicación:** Tienes un proyecto de color, pero en el turn cayó una overcard, el A♣. Esta carta justifica un doble barril de MP. Hacer check-raise aquí, incluso con un proyecto, es arriesgado porque el rango de tu oponente contiene muchos Ax. Tu proyecto de color tiene suficientes pot odds para igualar y aspirar a completar el color en el river. Igualar es la jugada de mayor valor esperado.

#### 【Ejercicio 24】
- **Situación:** 6-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Flop:** 7♣ 6♦ 2♠. Ambos pasan.
- **Turn:** 5♥
- **Acción:** Estás fuera de posición (OOP). Tu mano es 9♥ 8♥ (OESD). ¿Cuál es tu acción óptima?
   ① Pasar
   ② Apostar (probe bet)
   ③ Retirarse

> **Respuesta:** ② Apostar (probe bet)
> **Explicación:** Después de que ambos pasaron en el flop, conectaste un OESD en el turn. Esta es una excelente oportunidad para hacer una probe bet como semi-farol. Se asume que el rango del BTN es débil porque pasó en el flop. Tu apuesta puede hacer que muchas de las manos A-alto de tu oponente se retiren. Si te igualan, aún tienes un proyecto fuerte con potencial para hacer la mejor jugada (nuts). Pasar es una jugada pasiva que no aprovecha la fold equity y la equidad de esta mano.

#### 【Ejercicio 25】
- **Situación:** 9-max, 100BB. Estás en la BB. CO abre, y tú igualas.
- **Flop:** J♠ T♦ 6♣. CO hace C-bet, y tú igualas.
- **Turn:** 5♠
- **Acción:** Tú pasas. CO apuesta. Tu mano es T♠ 9♠ (par superior + proyecto de color).
- **¿Cuál es tu elección óptima?**
   ① Retirarse
   ② Igualar
   ③ Check-raise

> **Respuesta:** ③ Check-raise
> **Explicación:** Tienes una mano muy fuerte con par superior y un proyecto de color. Esta es una "mano combinada" (combo hand) que tiene las características tanto de un rango de valor de check-raise como de un rango de semi-farol. En lugar de simplemente igualar el doble barril de tu oponente, hacer check-raise te permite castigar sus faroles y extraer valor de manos fuertes como overpairs. En GTO, dichas manos combinadas fuertes se incorporan activamente al rango de check-raise.

#### 【Ejercicio 26】
- **Situación:** 6-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Flop:** A♥ 8♠ 3♦. Ambos pasan.
- **Turn:** 9♣
- **Acción:** Estás fuera de posición (OOP). Tu mano es T♣ 7♣. ¿Cuál es tu acción óptima?
   ① Pasar
   ② Apostar (probe bet)
   ③ Retirarse

> **Respuesta:** ② Apostar (probe bet)
> **Explicación:** Después de que ambos pasaron en el flop, conectaste un proyecto de escalera interna (J) y un proyecto de color backdoor en el turn. Se asume que el rango del BTN es débil porque pasó en el flop. Esta es una buena situación para hacer una probe bet (farol). Tu apuesta puede hacer que muchos de los pares de mano (22-77) y cartas altas de tu oponente se retiren. Aunque es un farol puro, en GTO es importante tomar la iniciativa agresivamente en tales situaciones.

#### 【Ejercicio 27】
- **Situación:** 9-max, 100BB. Estás en la BB. MP abre, y tú igualas.
- **Flop:** K♦ Q♦ 5♠. MP hace C-bet, y tú igualas.
- **Turn:** 2♣
- **Acción:** Tú pasas. MP apuesta. Tu mano es 5♣ 5♥ (set).
- **¿Cuál es tu elección óptima?**
   ① Retirarse
   ② Igualar
   ③ Check-raise

> **Respuesta:** ③ Check-raise
> **Explicación:** Hiciste slow play con un set en el flop, y tu oponente hizo un doble barril en el turn. Esta es una excelente oportunidad para hacer check-raise por valor. El rango de tu oponente incluye par superior (Kx, Qx), proyectos de color y proyectos de escalera. Tu check-raise puede extraer el máximo valor de estas manos. Simplemente igualar perdería valor si tu oponente pasa en el river.

#### 【Ejercicio 28】
- **Situación:** 6-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Flop:** 9♠ 5♣ 2♠. Ambos pasan.
- **Turn:** T♥
- **Acción:** Estás fuera de posición (OOP). Tu mano es K♠ Q♠ (proyecto de color).
- **¿Cuál es tu acción óptima?**
   ① Pasar
   ② Apostar (probe bet)
   ③ Retirarse

> **Respuesta:** ② Apostar (probe bet)
> **Explicación:** Después de que ambos pasaron en el flop, conectaste un proyecto de color en el turn. Se asume que el rango del BTN es débil, por lo que esta es una buena situación para hacer una probe bet como semi-farol. Tu apuesta puede hacer que muchas de las cartas altas y pares débiles de tu oponente se retiren. Si te igualan, aún tienes la oportunidad de completar tu color en el river. Quieres evitar pasar y darle a tu oponente una carta gratis.

#### 【Ejercicio 29】
- **Situación:** 9-max, 100BB. Estás en la BB. UTG abre, y tú igualas.
- **Flop:** T♥ 9♣ 6♥. UTG hace C-bet, y tú igualas.
- **Turn:** 3♦
- **Acción:** Tú pasas. UTG apuesta. Tu mano es 9♦ 8♦ (par medio + proyecto de escalera interna).
- **¿Cuál es tu elección óptima?**
   ① Retirarse
   ② Igualar
   ③ Check-raise

> **Respuesta:** ② Igualar
> **Explicación:** Tu mano tiene par medio y un proyecto de escalera interna, lo que le da cierto potencial. Sin embargo, tu oponente está haciendo un doble barril desde UTG, y su rango es muy fuerte. Hacer check-raise aquí es demasiado arriesgado contra las manos más fuertes de tu oponente (overpairs, sets, proyectos fuertes). Tu mano es un poco demasiado fuerte para retirarse. Por lo tanto, igualar para obtener pot odds y aspirar a completar tu proyecto en el river es la jugada más equilibrada.

#### 【Ejercicio 30】
- **Situación:** 6-max, 100BB. Estás en la BB. CO abre, y tú igualas.
- **Flop:** K♠ 8♦ 4♣. Ambos pasan.
- **Turn:** 5♠
- **Acción:** Estás fuera de posición (OOP). Tu mano es 7♠ 6♠ (OESD + proyecto de color).
- **¿Cuál es tu acción óptima?**
   ① Pasar
   ② Apostar (probe bet)
   ③ Retirarse

> **Respuesta:** ② Apostar (probe bet)
> **Explicación:** Después de que ambos pasaron en el flop, conectaste un OESD y un proyecto de color en el turn, lo que te da un "proyecto combinado monstruoso". Esta es una mano casi perfecta para hacer una probe bet. Se asume que el rango del CO es débil porque pasó en el flop. Tu apuesta puede hacer que la mayoría de las manos de tu oponente se retiren. Si te igualan, tienes muchas outs para ganar en el river. Pasar es una opción impensable.

## Capítulo 2: Estrategia Básica del River

Todas las cartas han sido reveladas, y no se repartirán más cartas en la calle final: el river. Aquí es donde toda la información construida en las calles anteriores converge, y se toman las decisiones más grandes y cruciales. Un solo error en el river a menudo puede anular todas las ganancias anteriores.

El núcleo de la estrategia del river se reduce a "estimar con precisión el rango de tu oponente y determinar la fuerza de tu mano contra ese rango". GTO (Estrategia Óptima de Teoría de Juegos) proporciona un marco basado en el equilibrio matemático para tomar decisiones óptimas en esta situación incierta.

En este capítulo, diseccionaremos a fondo las tres acciones principales en el river: "apuestas de valor", "faroles" y "cazafaroles" desde la perspectiva de GTO.

1.  **Apuestas de Valor y Tamaño de la Apuesta:** Cuando estás seguro de tener una mano fuerte, aprende el concepto de apuestas de valor (value bets) para extraer la máxima cantidad de fichas de tu oponente, y cómo elegir el tamaño de apuesta para maximizar su efectividad.
2.  **Concepto de Farol y Bloqueadores:** Cuando tu mano es débil y no puedes ganar en el showdown, profundiza en la técnica del farol para hacer que tu oponente se retire y ganar el bote. Comprende cómo el concepto de "bloqueadores", que bloquean las manos fuertes de tu oponente, aumenta drásticamente la tasa de éxito de un farol.
3.  **Teoría del Cazafaroles:** Aprende el razonamiento matemático (MDF: Frecuencia Mínima de Defensa) y el pensamiento práctico detrás de los "cazafaroles" (bluff catching), que consiste en identificar si la apuesta de tu oponente es de valor o un farol y luego igualar para atrapar su farol.

Quien domina el river, domina el póker. A través de este capítulo, superarás el miedo al river y podrás tomar decisiones con confianza para maximizar el bote o minimizar las pérdidas.

---

### 2-1: Apuestas de Valor y Tamaño de la Apuesta

Cuando tienes una mano fuerte en el river, tu único objetivo es "extraer la mayor cantidad de valor posible de tu oponente". Sin embargo, no se trata solo de apostar grande. Si la apuesta es demasiado grande, tu oponente se retirará; si es demasiado pequeña, perderás valor. Las apuestas de valor en el river en GTO se basan en este delicado equilibrio.

Un factor importante para determinar el tamaño óptimo de la apuesta es predecir el "rango de igualar de tu oponente". Es decir, debes pensar "¿con qué manos me igualará mi oponente si apuesto?".

- **Si el rango de tu oponente aún contiene muchas manos fuertes:** Un tamaño de apuesta grande (75% del bote a overbet) es efectivo. Es probable que tu oponente iguale con manos como par superior o dos pares, y puedes extraer el máximo valor de ellas.
- **Si el rango de tu oponente es débil o se centra en cazafaroles:** Un tamaño de apuesta pequeño (25%-50% del bote) es efectivo. Aunque tu oponente no tenga una mano fuerte, podría pensar "tal vez sea un farol" e igualar con un par débil o A-alto como "cazafaroles". Una apuesta pequeña está diseñada para hacer que estas manos igualen.

Además, GTO utiliza el concepto de "polarización" también en el river. Es decir, el rango de apuestas se polariza a "manos de valor muy fuertes" y "faroles puros". Esto hace que sea muy difícil para tu oponente determinar si tu apuesta es por valor o un farol.

En esta sección, a través de ejercicios, perfeccionarás la habilidad de leer el rango de tu oponente y elegir el tamaño de apuesta óptimo para maximizar el valor de tu mano.

#### 【Ejercicio 31】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** K♠ 8♦ 3♣ 7♥ 2♠ (board seco con cartas irrelevantes)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** A♠ K♥ (par superior, kicker superior)
- **¿Cuál es tu elección óptima?**
   ① Apostar (75% del bote)
   ② Pasar
   ③ Apostar (25% del bote)

> **Respuesta:** ① Apostar (75% del bote)
> **Explicación:** Has apostado continuamente desde el flop, y tu oponente ha seguido igualando. El board es muy seco, con pocos proyectos. El rango de tu oponente que ha seguido igualando probablemente se centra en Kx débil, 8x o pares de mano (99-JJ). Tu par superior, kicker superior, vence a la mayoría de estas manos. Por lo tanto, deberías hacer una tercera apuesta de valor. Se recomienda un tamaño grande (alrededor del 75% del bote) para extraer el máximo valor de los Kx débiles de tu oponente.

#### 【Ejercicio 32】
- **Situación:** 6-max, 100BB. Abres desde el CO, la BB iguala.
- **Board:** Q♥ J♥ 5♠ 2♣ 3♦ (board donde el proyecto de color falló)
- **Acción:** Hiciste C-bet en el flop y la BB igualó. Ambos pasaron en el turn. En el river, la BB pasa.
- **Tu mano:** A♠ Q♠ (par superior, kicker superior)
- **¿Cuál es tu elección óptima?**
   ① Apostar (66% del bote)
   ② Pasar
   ③ Apostar (10% del bote)

> **Respuesta:** ① Apostar (66% del bote)
> **Explicación:** El proyecto de color del flop no se completó en el river. El rango de tu oponente que igualó la C-bet del flop incluía muchas manos de proyecto de corazón. Estas manos pueden convertirse en "cazafaroles" en el river o intentar un farol. Dado que pasaste en el turn, tu oponente podría pensar que tu mano no es tan fuerte. Hacer una apuesta de tamaño medio a grande aquí puede extraer valor de los pares Jx o 5x de tu oponente, o de manos de proyecto que no se completaron pero que no quieren retirarse.

#### 【Ejercicio 33】
- **Situación:** 9-max, 100BB. Abres desde UTG, el BTN iguala.
- **Board:** A♠ T♦ 4♠ 8♣ 7♣ (board con cartas irrelevantes)
- **Acción:** Apostaste en el flop y el turn, y el BTN igualó. En el river, tú pasas.
- **Tu mano:** A♥ K♥ (par superior, kicker superior)
- **¿Cuál es tu elección óptima?**
   ① Check/call
   ② Check/fold
   ③ Check/raise

> **Respuesta:** ① Check/call
> **Explicación:** Elegiste pasar en el river. Esto podría ser para controlar el bote o para inducir un farol de tu oponente, anticipando posibles escaleras (65s, etc.) o dos pares en su rango. Si tu oponente apuesta, tu par superior, kicker superior, es lo suficientemente fuerte como para atrapar sus faroles (proyectos fallidos, etc.). Esto se llama un "cazafaroles". En GTO, en una situación así, se elige check/call para obtener ganancias de los faroles de tu oponente.

#### 【Ejercicio 34】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** 9♠ 8♠ 5♦ T♥ K♥ (board con muchos proyectos)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** A♠ A♣ (overpair)
- **¿Cuál es tu elección óptima?**
   ① Apostar (75% del bote)
   ② Pasar
   ③ Apostar (25% del bote)

> **Respuesta:** ② Pasar
> **Explicación:** Este board es muy peligroso. Se han completado muchas escaleras (QJ, J7) y colores (picas, corazones). Tu overpair AA, aunque fuerte en el flop, pierde contra muchas manos hechas en el river. Si haces una apuesta de valor aquí, solo te igualarán manos más fuertes que la tuya. En GTO, en boards tan peligrosos, se elige pasar con manos que tienen valor de showdown (A-alto o un par) para minimizar las pérdidas. Si tu oponente también pasa, puedes ganar el bote (check/check down).

#### 【Ejercicio 35】
- **Situación:** 9-max, 100BB. Abres desde el CO, la BB iguala.
- **Board:** K♦ 7♠ 2♣ 5♦ 9♦ (board donde se completó un color backdoor)
- **Acción:** Hiciste C-bet en el flop y la BB igualó. Ambos pasaron en el turn. En el river, la BB pasa.
- **Tu mano:** A♦ Q♠ (color nut)
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote)
   ② Pasar
   ③ Apostar (33% del bote)

> **Respuesta:** ① Apostar (tamaño del bote)
> **Explicación:** Has completado el color nut en el river. Dado que ambos pasaron en el turn, es poco probable que tu oponente sospeche que tienes un color fuerte. El rango de tu oponente podría incluir Kx, pares de mano o manos débiles con diamantes. En una situación así, una apuesta grande (tamaño del bote o overbet) es muy efectiva para extraer el máximo valor de las manos débiles que tu oponente pueda tener. Tu oponente podría igualar tu apuesta, confundiéndola con un farol.

#### 【Ejercicio 36】
- **Situación:** 6-max, 100BB. Abres desde la SB, la BB iguala.
- **Board:** Q♣ T♠ 6♥ 3♥ 2♦ (board con cartas irrelevantes)
- **Acción:** Hiciste C-bet en el flop y la BB igualó. Ambos pasaron en el turn. En el river, tú pasas.
- **Tu mano:** K♠ Q♠ (par superior)
- **Tu oponente apuesta. ¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Tienes par superior desde OOP y elegiste pasar en el turn y el river. Esta línea puede inducir faroles de tu oponente. Si tu oponente apuesta, tu par superior vence a muchas manos de farol y funciona como un cazafaroles. Dado que ambos pasaron en el turn, es poco probable que tu oponente tenga una mano muy fuerte. Por lo tanto, la apuesta de tu oponente es probablemente un farol o una apuesta de valor fina. Igualar para obtener ganancias de los faroles de tu oponente es la jugada óptima.

#### 【Ejercicio 37】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** J♥ 8♦ 4♠ 5♥ K♥ (board donde se completó un color)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** A♥ 2♥ (color nut)
- **¿Cuál es tu elección óptima?**
   ① Apostar (200% del bote, overbet)
   ② Pasar
   ③ Apostar (50% del bote)

> **Respuesta:** ① Apostar (200% del bote, overbet)
> **Explicación:** Tienes el color nut, y tu oponente ha igualado dos apuestas. El rango de tu oponente probablemente incluye colores débiles, sets o dos pares. En una situación así, los tamaños de apuesta normales no extraerán el máximo valor. En GTO, cuando tu rango es abrumadoramente ventajoso contra el de tu oponente (lo que se llama "ventaja de nuts"), se hace un overbet para maximizar las ganancias. Es probable que tu oponente iguale tu apuesta con una mano fuerte, sin pensar que es un farol.

#### 【Ejercicio 38】
- **Situación:** 6-max, 100BB. Abres desde MP, el BTN iguala.
- **Board:** T♠ 9♣ 5♠ 2♥ 3♦ (board con cartas irrelevantes)
- **Acción:** Hiciste C-bet en el flop y el BTN igualó. Ambos pasaron en el turn. En el river, tú pasas.
- **Tu mano:** A♥ T♥ (par superior)
- **A partir de este resultado, ¿se puede decir que tu check en el river fue correcto?**
   ① Fue correcto.
   ② Fue un error. Deberías haber apostado.
   ③ Es difícil decirlo.

> **Respuesta:** ② Fue un error. Deberías haber apostado.
> **Explicación:** Dado que ambos pasaron en el turn, la probabilidad de que tu oponente tenga una mano fuerte disminuyó. Tu par superior vence a muchas manos que tu oponente podría tener (9x, pares de mano, A-alto, etc.). Al pasar en el river, pierdes valor de estas manos y le das una carta gratis a una mano que pierde en el showdown. En una situación así, deberías haber apostado por valor fino (estrategia de apuesta/fold).

#### 【Ejercicio 39】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** K♠ T♦ 9♣ 3♥ 4♣ (board con cartas irrelevantes)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** K♥ Q♥ (par superior)
- **¿Cuál es tu elección óptima?**
   ① Apostar (75% del bote)
   ② Pasar
   ③ Apostar (25% del bote)

> **Respuesta:** ③ Apostar (25% del bote)
> **Explicación:** Tienes par superior, pero tu kicker (Q) es mediocre. El rango de tu oponente que ha seguido igualando podría incluir Kx más fuerte (AK, KJ), sets o dos pares. Sin embargo, también incluirá Kx débil, Tx o simplemente cazafaroles. En una situación así, una apuesta grande solo será igualada por manos fuertes, pero una apuesta pequeña (p. ej., 25% del bote) podría ser igualada por un rango más amplio de manos de tu oponente. Una apuesta pequeña para valor fino es la jugada óptima.

#### 【Ejercicio 40】
- **Situación:** 6-max, 100BB. Abres desde el CO, la BB iguala.
- **Board:** 8♥ 7♠ 6♥ 5♠ 4♥ (board con escalera y color)
- **Acción:** El bote se pasó hasta el river.
- **Tu mano:** A♠ K♠
- **¿Cuál es tu elección óptima?**
   ① Apostar (farol)
   ② Pasar
   ③ Apostar poco (farol)

> **Respuesta:** ② Pasar
> **Explicación:** Este board es muy peligroso, con muchas escaleras y colores completados. Que se haya pasado hasta el river sugiere que es muy probable que ninguno de los jugadores haya conectado con este board. Tu mano es A-alto y tiene valor de showdown. Si haces un farol aquí, es probable que te igualen si tu oponente tiene algún par o un proyecto (que no se completó pero tiene valor de showdown). Tu oponente también podría tener A-alto. En GTO, con manos que tienen valor de showdown, es estándar pasar y aspirar al showdown en lugar de forzar un farol.

### 2-2: Concepto de Farol y Bloqueadores

El river es la última calle donde ya no se puede esperar una mejora de la equidad. Esto significa que una mano que no puede ganar en el showdown solo puede ganar el bote mediante un "farol". El farol en el river en GTO no es un ataque imprudente, sino una técnica extremadamente sofisticada basada en el razonamiento matemático.

La selección de manos para farolear en el river en GTO se basa principalmente en dos factores:

1.  **Falta de valor de showdown:** Las manos óptimas para farolear son aquellas que tienen una probabilidad cercana a cero de ganar si se llega al showdown. Por ejemplo, los "proyectos fallidos" que se persiguieron desde el flop son típicos. Si una mano tiene algún valor de showdown (como A-alto), a veces es mejor pasar y atrapar el farol del oponente que farolear.
2.  **Efecto bloqueador:** Este es el concepto más importante. Si tu mano contiene cartas que reducen las combinaciones de "manos fuertes (manos que igualarían)" que tu oponente podría tener, la tasa de éxito de tu farol aumenta drásticamente. Por ejemplo, si hay un posible color en el board y tú tienes el As de ese palo, estás "bloqueando" la posibilidad de que tu oponente tenga el color nut, lo que hace que tu farol sea más probable que tenga éxito.

El tamaño de la apuesta y la frecuencia del farol también son importantes. En GTO, al apostar el tamaño del bote, generalmente se construye un rango con una proporción de 2:1 (2 apuestas de valor por 1 de farol). Esto hace que tu oponente sea indiferente a igualar o retirarse, evitando que sea explotado.

En esta sección, aprenderás con qué manos farolear y cómo usar los bloqueadores de manera efectiva para mejorar drásticamente tu poder ofensivo en el river.

#### 【Ejercicio 41】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** K♠ T♥ 6♠ 2♣ 3♦ (board donde los proyectos fallaron)
- **Acción:** Hiciste C-bet en el flop y la BB igualó. Ambos pasaron en el turn. En el river, la BB pasa.
- **Tu mano:** Q♠ J♠ (el proyecto combinado del flop falló)
- **¿Cuál es tu elección óptima?**
   ① Apostar (75% del bote, farol)
   ② Pasar (rendirse)
   ③ Apostar poco (farol)

> **Respuesta:** ① Apostar (75% del bote, farol)
> **Explicación:** Tu mano era un proyecto combinado fuerte en el flop, pero no se completó nada en el river. El valor de showdown es cero. Esta es una excelente candidata para un farol en el river. Especialmente, tu mano Q♠ J♠ bloquea las combinaciones de escaleras (AQ) y dos pares (KQ, KJ, TQ, TJ) que tu oponente podría tener. Este efecto bloqueador reduce la probabilidad de que tu oponente tenga una mano fuerte, lo que hace que tu farol tenga más probabilidades de éxito. Presiona al máximo a los pares débiles (6x, etc.) que tu oponente pueda tener con una apuesta grande.

#### 【Ejercicio 42】
- **Situación:** 6-max, 100BB. Abres desde el CO, la BB iguala.
- **Board:** A♥ K♦ 7♠ 4♣ 2♥ (board con cartas irrelevantes)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** Q♦ J♦
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote, farol)
   ② Pasar
   ③ Apostar poco (farol)

> **Respuesta:** ② Pasar
> **Explicación:** Tu mano es Q-alto sin valor de showdown. Sin embargo, esta mano no es adecuada para un farol. Esto se debe a que no tienes ningún bloqueador contra el rango de igualar de tu oponente (Ax, Kx). No hay posibilidad de un proyecto de color en el board, y no está claro qué manos se retiraría tu oponente. En GTO, se evitan los faroles con manos "sin nada" como esta, y se eligen manos con efectos de bloqueador o proyectos fallidos para farolear. En este caso, lo mejor es simplemente pasar y rendirse.

#### 【Ejercicio 43】
- **Situación:** 9-max, 100BB. Abres desde UTG, el BTN iguala.
- **Board:** Q♠ J♠ 8♦ 3♣ 2♦
- **Acción:** Apostaste en el flop y el turn, y el BTN igualó. En el river, tú pasas. Luego el BTN apuesta el tamaño del bote.
- **Tu mano:** A♠ K♠ (el proyecto de color nut falló)
- **¿Cuál es tu elección óptima?**
   ① Igualar (cazafaroles)
   ② Retirarse
   ③ Subir (all-in, farol)

> **Respuesta:** ③ Subir (all-in, farol)
> **Explicación:** Tu proyecto de color nut falló, y tu mano es A-alto sin valor de showdown. Tu oponente hizo una gran apuesta en el river. Esto podría ser una apuesta de valor (sets, dos pares, etc.) o un farol. Aquí, tu A♠ K♠ funciona como un bloqueador potente. El A♠ bloquea la posibilidad de que tu oponente tenga el color nut, y el K♠ bloquea la posibilidad de que tenga el segundo color nut. Con este efecto bloqueador, al resubir all-in, puedes hacer que muchas de las manos de valor de tu oponente (dos pares o sets) se retiren y robar el bote. Esta es una jugada muy avanzada, pero es un ejemplo de cómo GTO utiliza los faroles.

#### 【Ejercicio 44】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** K♥ 8♥ 4♠ 9♠ 2♣
- **Acción:** Hiciste C-bet en el flop y la BB igualó. Ambos pasaron en el turn. En el river, la BB pasa.
- **Tu mano:** A♥ T♥ (el proyecto de color nut falló)
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote, farol)
   ② Pasar
   ③ Apostar poco (farol)

> **Respuesta:** ① Apostar (tamaño del bote, farol)
> **Explicación:** Tu proyecto de color nut falló, y tu mano es A-alto sin valor de showdown. Esta es una candidata típica para un farol en el river. Especialmente, tener el A♥ bloquea la posibilidad de que tu oponente tenga el color nut. Dado que ambos pasaron en el turn, se asume que el rango de tu oponente no es tan fuerte. Hacer una apuesta grande puede presionar al máximo a los pares Kx o 8x que tu oponente pueda tener y hacer que se retiren.

#### 【Ejercicio 45】
- **Situación:** 9-max, 100BB. Abres desde MP, la BB iguala.
- **Board:** J♦ T♠ 6♣ 5♦ A♦ (board donde se completó un color)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** K♠ Q♠ (el proyecto de escalera falló)
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote, farol)
   ② Pasar
   ③ Apostar poco (farol)

> **Respuesta:** ② Pasar
> **Explicación:** Tu proyecto de escalera falló. En el river, se completó un color en el board, lo que hace que un farol sea muy arriesgado. Es probable que tu oponente haya igualado con muchas manos de diamantes, y tu farol será igualado fácilmente. Tu mano no tiene ningún bloqueador contra el rango de color de tu oponente. En GTO, en una situación así, se abandona el farol y se pasa para minimizar las pérdidas.

#### 【Ejercicio 46】
- **Situación:** 6-max, 100BB. Abres desde la SB, la BB iguala.
- **Board:** Q♥ 9♥ 4♠ 2♠ 3♠ (board donde se completó un color backdoor)
- **Acción:** Hiciste C-bet en el flop y la BB igualó. Ambos pasaron en el turn. En el river, tú apuestas.
- **Tu mano:** A♠ 5♠ (color completado en el river)
- **¿Esta apuesta se clasifica como?**
   ① Apuesta de valor
   ② Farol

> **Respuesta:** ① Apuesta de valor
> **Explicación:** Has completado el color nut en el river. Esta es una clara apuesta de valor. Sin embargo, la intención de este problema es considerar todo tu rango de apuestas. En GTO, al apostar en una situación así, haces apuestas de valor con manos que tienen A♠ (color nut) y, al mismo tiempo, haces faroles con manos de proyecto fallidas que no tienen A♠ (p. ej., K♥T♥). Tener el A♠ bloquea la posibilidad de que tu oponente tenga el color nut, lo que hace que tu apuesta de valor sea más segura. Por el contrario, al farolear, es más probable que tengas éxito porque tu oponente no tiene el color nut.

#### 【Ejercicio 47】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** K♠ T♦ 9♣ 8♥ 7♠ (board donde se completó una escalera)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** A♣ J♣ (bloqueador de escalera nut)
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote, farol)
   ② Pasar
   ③ Apostar poco (farol)

> **Respuesta:** ① Apostar (tamaño del bote, farol)
> **Explicación:** Se completó una escalera en el board, pero tu mano contiene una J, que completa la escalera nut (AQ). Este es un bloqueador potente. Tu mano reduce la probabilidad de que tu oponente tenga la escalera nut. El rango de tu oponente probablemente se centra en Kx, Tx, 9x. Al hacer una apuesta de farol grande contra estas manos, puedes hacer que se retiren. Esta mano, sin valor de showdown, es ideal para un farol.

#### 【Ejercicio 48】
- **Situación:** 6-max, 100BB. Abres desde MP, la BB iguala.
- **Board:** 8♠ 7♠ 6♦ 5♦ 9♥ (board donde se completó una escalera)
- **Acción:** Apostaste en el flop y el turn, y la BB igualó. En el river, la BB pasa.
- **Tu mano:** A♥ A♣
- **¿Cuál es tu elección óptima?**
   ① Apostar (farol)
   ② Pasar
   ③ Apostar (apuesta de valor)

> **Respuesta:** ② Pasar
> **Explicación:** En el river se completó una escalera. Tu overpair AA ahora solo tiene valor de cazafaroles. Farolear aquí no es una buena idea porque tu mano tiene valor de showdown. Si pasas, puedes vencer los proyectos fallidos de tu oponente. Además, no tienes cartas que bloqueen el rango de tu oponente. En GTO, con manos que tienen valor de showdown, es estándar pasar en lugar de forzar un farol.

#### 【Ejercicio 49】
- **Situación:** 9-max, 100BB. Abres desde UTG, el BTN iguala.
- **Board:** Q♥ T♥ 4♣ 2♣ 3♦
- **Acción:** Hiciste C-bet en el flop y el BTN igualó. Ambos pasaron en el turn. En el river, tú pasas.
- **Tu mano:** K♥ J♥ (el proyecto de color falló)
- **¿Cuál es tu elección óptima?**
   ① Check/fold
   ② Check/call
   ③ Considerar subir si el oponente apuesta

> **Respuesta:** ① Check/fold
> **Explicación:** Tu proyecto de color falló, y tu mano es K-alto sin valor de showdown. El bote es pequeño porque ambos pasaron en el turn. Si pasas en el river y tu oponente apuesta, es probable que sea una apuesta de valor. Tu mano no tiene efectos bloqueadores y no es lo suficientemente fuerte como para atrapar un farol. En una situación así, es óptimo simplemente retirarse para minimizar las pérdidas.

#### 【Ejercicio 50】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Board:** A♠ K♠ Q♦ J♦ T♣ (escalera en el board)
- **Acción:** El bote se pasó hasta el river.
- **Tu mano:** 9♠ 8♠
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote, farol)
   ② Pasar
   ③ Apostar poco (farol)

> **Respuesta:** ① Apostar (tamaño del bote, farol)
> **Explicación:** Se completó una escalera en el board, y ambos pasaron hasta el river. Esto sugiere que es muy probable que ninguno de los jugadores haya conectado con este board. Tu mano es 9-alto y no tiene valor de showdown. Sin embargo, esta situación es ideal para un farol. Al apostar, puedes representar que tienes la escalera. Tu oponente, incluso si tiene A-alto o K-alto, se verá obligado a retirarse por temor a la escalera. En GTO, los faroles en situaciones donde "el board lo dice todo" son muy efectivos.

### 2-3: Teoría del Cazafaroles

Cuando tu oponente apuesta en el river, ¿qué haces si tu mano tiene una "fuerza ambigua"? Si tienes una mano de nivel nut, subes; si tienes una mano completamente vacía, te retiras. Pero, ¿cómo manejas las manos como un par o A-alto, que "vencen a los faroles de tu oponente pero pierden contra sus apuestas de valor"? Estas manos se llaman "cazafaroles" (bluff catchers), y su manejo es una de las decisiones más difíciles en el póker.

GTO resuelve este difícil problema utilizando el concepto matemático de "MDF (Minimum Defense Frequency / Frecuencia Mínima de Defensa)". La MDF es la proporción que indica "con qué frecuencia mínima debes igualar (defender) para hacer que el farol de tu oponente sea indiferente".

La fórmula es simple: **MDF = 1 - (Tamaño de la Apuesta / (Tamaño del Bote + Tamaño de la Apuesta))**

Por ejemplo, si el bote es 100 y tu oponente apuesta 75 (apuesta del 75% del bote), el tamaño del bote será 100+75=175. La MDF es 1 - (75 / 175) ≈ 57%. Esto significa que si igualas con el 57% superior de tu rango, tu oponente no obtendrá ganancias con ningún farol.

Sin embargo, en la práctica, es imposible calcular la MDF constantemente y determinar con precisión el porcentaje superior de tu rango. Por lo tanto, se requiere un enfoque más práctico:

- **Considera el rango de tu oponente:** ¿Con qué manos es probable que tu oponente haga apuestas de valor y con qué manos es probable que farolee?
- **Efecto bloqueador:** ¿Tu mano bloquea el rango de valor de tu oponente? (p. ej., si no hay posibilidad de color en el board, y tú tienes el As de ese palo, la probabilidad de que tu oponente farolee con A-alto disminuye).
- **Tendencias del oponente:** ¿Tu oponente es un jugador que farolea mucho o es un jugador honesto? (Esto está en el ámbito de la explotación, fuera de GTO, pero es muy importante en la práctica).

En esta sección, comprenderás el trasfondo teórico de la MDF y dominarás las técnicas prácticas de cazafaroles, considerando los efectos de los bloqueadores y el rango de tu oponente.

#### 【Ejercicio 51】
- **Situación:** 9-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Board:** K♠ 8♦ 3♣ 7♥ 2♠ (board seco con cartas irrelevantes)
- **Acción:** El BTN apuesta en el flop y el turn, y tú igualas. En el river, el BTN apuesta el tamaño del bote.
- **Tu mano:** K♣ Q♣ (par superior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Tu oponente ha hecho tres apuestas (triple barril). Su rango está muy polarizado, lo que significa que tiene una mano de valor fuerte (Kx fuerte o sets) o un farol completo (proyectos fallidos, etc.). Tu par superior pierde contra las manos de valor de tu oponente, pero vence a todas sus manos de farol. El tamaño de la apuesta de tu oponente es el tamaño del bote, por lo que la MDF es de aproximadamente el 50%. Tu par superior está claramente en el 50% superior de tu rango. Por lo tanto, según GTO, igualar para atrapar el farol de tu oponente es la jugada correcta.

#### 【Ejercicio 52】
- **Situación:** 6-max, 100BB. Estás en el BTN. El CO abre, y tú igualas.
- **Board:** Q♥ J♥ 5♠ 2♣ 3♦ (board donde el proyecto de color falló)
- **Acción:** El CO hace C-bet en el flop y tú igualas. Ambos pasaron en el turn. En el river, el CO apuesta el tamaño del bote.
- **Tu mano:** A♠ 5♠ (par inferior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ② Retirarse
> **Explicación:** Tu oponente hizo una gran apuesta en el river. Dado que el proyecto de color del flop no se completó, tu oponente podría estar faroleando con un proyecto fallido. Sin embargo, tu mano es un par inferior, un cazafaroles muy débil. El rango de tu oponente contiene muchas manos que te vencen (Qx, Jx, overpairs). Incluso considerando la MDF, igualar con esta mano sería una defensa excesiva (over-calling). Es prudente igualar con cazafaroles más fuertes (Jx o pares de mano) y retirarse con esta mano.

#### 【Ejercicio 53】
- **Situación:** 9-max, 100BB. Estás en la BB. UTG abre, y tú igualas.
- **Board:** A♠ T♦ 4♠ 8♣ 7♣
- **Acción:** UTG apuesta en el flop y el turn, y tú igualas. En el river, UTG apuesta el tamaño del bote.
- **Tu mano:** T♠ 9♠ (segundo par + proyecto de color fallido)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Tu oponente ha hecho un triple barril desde UTG, y su rango parece muy fuerte. Sin embargo, tu mano T♠ 9♠ no es solo un segundo par. Dado que el proyecto de color de picas falló, bloquea las combinaciones de proyectos de color fallidos que tu oponente podría estar usando como farol. Este efecto bloqueador reduce la proporción de faroles en el rango de tu oponente y aumenta la proporción de valor. Sin embargo, la posibilidad de un farol sigue siendo significativa, y tu segundo par funciona como un cazafaroles. Aunque es una decisión difícil, GTO a menudo recomienda igualar.

#### 【Ejercicio 54】
- **Situación:** 6-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Board:** 9♠ 8♠ 5♦ T♥ K♥ (board con muchos proyectos)
- **Acción:** El BTN apuesta en el flop y el turn, y tú igualas. En el river, el BTN apuesta el tamaño del bote.
- **Tu mano:** Q♠ J♠ (escalera)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ③ Subir
> **Explicación:** Tienes una escalera, pero el board también tiene potencial de color. La apuesta del tamaño del bote de tu oponente podría ser un color o un farol. Tu escalera vence a los faroles de tu oponente, pero pierde contra un color. Sin embargo, lo importante aquí es que tu mano bloquea las manos de nivel nut de tu oponente (color de picas). Al subir en esta situación, puedes presionar a los colores o escaleras más débiles que tu oponente pueda tener y hacer que se retiren. Aunque igualar es posible, subir para maximizar el bote es una opción más agresiva.

#### 【Ejercicio 55】
- **Situación:** 9-max, 100BB. Estás en el BTN. El CO abre, y tú igualas.
- **Board:** K♦ 7♠ 2♣ 5♦ 9♦ (board donde se completó un color backdoor)
- **Acción:** El CO hace C-bet en el flop y tú igualas. Ambos pasaron en el turn. En el river, el CO apuesta el tamaño del bote.
- **Tu mano:** K♥ Q♥ (par superior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ② Retirarse
> **Explicación:** En el river se completó un color. Después de que ambos pasaron en el turn, tu oponente hizo una gran apuesta en el river. Esto significa que tu oponente ha completado un color o está faroleando. Tu mano es par superior, pero en este board, es demasiado débil como cazafaroles. Tu mano no bloquea el rango de farol de tu oponente (p. ej., A-alto). Igualar en una situación así es probable que tenga un valor esperado negativo. Lo mejor es simplemente retirarse.

#### 【Ejercicio 56】
- **Situación:** 6-max, 100BB. Estás en la BB. La SB abre, y tú igualas.
- **Board:** Q♣ T♠ 6♥ 3♥ 2♦
- **Acción:** La SB hace C-bet en el flop y tú igualas. Ambos pasaron en el turn. En el river, la SB apuesta el 75% del bote.
- **Tu mano:** T♣ 9♣ (segundo par)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Dado que ambos pasaron en el turn, el rango de tu oponente no es tan fuerte. La apuesta de tu oponente en el river podría ser una apuesta de valor con Qx u overpairs, o un farol con proyectos fallidos (proyectos de corazón, etc.). Tu segundo par pierde contra las apuestas de valor de tu oponente, pero vence a todos sus faroles. El tamaño de la apuesta de tu oponente es del 75% del bote, por lo que la MDF es de aproximadamente el 57%. Tu segundo par es lo suficientemente fuerte como para igualar en tu rango. Esta es una situación típica de cazafaroles.

#### 【Ejercicio 57】
- **Situación:** 9-max, 100BB. Estás en el BTN. MP abre, y tú igualas.
- **Board:** J♥ 8♦ 4♠ 5♥ K♥ (board donde se completó un color)
- **Acción:** MP apuesta en el flop y el turn, y tú igualas. En el river, MP apuesta el tamaño del bote.
- **Tu mano:** K♠ Q♠ (par superior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ② Retirarse
> **Explicación:** En el river se completó un color, y tu oponente hizo una gran apuesta por tercera vez. El rango de tu oponente es muy fuerte y es probable que tenga un color o un set. Tu par superior es una mano muy débil en esta situación. Tu mano no bloquea ningún corazón, lo que reduce la probabilidad de que tu oponente esté faroleando. Igualar en una situación así es probable que resulte en una gran pérdida a largo plazo. En GTO, en una situación tan desesperada, se requiere retirarse.

#### 【Ejercicio 58】
- **Situación:** 6-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Board:** A♠ K♦ Q♦ J♦ T♣ (escalera en el board)
- **Acción:** Ambos pasaron en el flop y el turn. En el river, el BTN apuesta el tamaño del bote.
- **Tu mano:** A♥ 2♥ (par superior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Se completó una escalera en el board, pero tu oponente apostó por primera vez en el river. Esto sugiere que es poco probable que tu oponente tenga la escalera (si la tuviera, probablemente habría apostado antes). La apuesta de tu oponente es probablemente un farol o un valor fino (dos pares, etc.). Tu par superior vence a muchas manos de farol de tu oponente. Además, tu A♥ reduce ligeramente la probabilidad de que tu oponente esté faroleando con un As. Aunque es una decisión delicada, dado que tu oponente es del BTN (una posición con un rango amplio), la posibilidad de un farol es significativa, y igualar a menudo tiene un valor esperado positivo.

#### 【Ejercicio 59】
- **Situación:** 9-max, 100BB. Estás en la BB. El CO abre, y tú igualas.
- **Board:** T♠ 9♣ 5♠ 2♥ 3♦
- **Acción:** El CO hace C-bet en el flop y tú igualas. Ambos pasaron en el turn. En el river, el CO apuesta el 75% del bote.
- **Tu mano:** 9♥ 8♥ (par superior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Dado que ambos pasaron en el turn, el rango de tu oponente no es tan fuerte. La apuesta de tu oponente en el river podría ser una apuesta de valor con Tx u overpairs, o un farol con proyectos fallidos. Tu par superior pierde contra muchas de las apuestas de valor de tu oponente, pero vence a todos sus faroles. Tu mano bloquea algunos proyectos de escalera (QJ, J8, 87, etc.) que tu oponente podría estar usando como farol, lo que aumenta ligeramente la probabilidad de que tu oponente esté faroleando. Considerando la MDF y el efecto bloqueador, igualar es una decisión razonable.

#### 【Ejercicio 60】
- **Situación:** 6-max, 100BB. Estás en el BTN. MP abre, y tú igualas.
- **Board:** 8♥ 7♠ 6♥ 5♠ 4♥ (board con escalera y color)
- **Acción:** MP apuesta en el flop y el turn, y tú igualas. En el river, MP apuesta el tamaño del bote.
- **Tu mano:** T♥ T♠ (overpair)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ② Retirarse
> **Explicación:** Este board es muy peligroso, con muchas escaleras y colores completados. Tu oponente ha apostado tres veces desde un rango cerrado de MP, lo que sugiere un rango muy fuerte. Tu overpair TT pierde contra la mayoría de las manos de valor en este board. Aunque tu mano tiene el T♥, que bloquea algunas combinaciones de color de tu oponente, la probabilidad de que tu oponente tenga una escalera o un color débil sigue siendo muy alta. Igualar en una situación así es probable que resulte en una gran pérdida. En GTO, en una situación tan desesperada, se elige retirarse.

## Capítulo 3: Planificación Multi-calle

En los capítulos anteriores, hemos aprendido estrategias GTO para calles individuales como el turn y el river. Sin embargo, los verdaderos jugadores avanzados no ven el póker como calles separadas. Predicen múltiples escenarios hasta el river desde el flop y deciden sus acciones actuales en consecuencia. Esta capacidad de construir una historia coherente a lo largo de múltiples calles es el tema de este capítulo: "Planificación Multi-calle".

La falta de planificación es la mayor debilidad de los jugadores intermedios. Por ejemplo, hacer una C-bet en el flop sin pensar, solo para quedarse paralizado cuando cae una carta desfavorable en el turn. O que el bote se haga demasiado grande en el river y no saber qué hacer. Todas estas son tragedias que ocurren porque no se tenía un plan claro desde el flop.

En este capítulo, profundizaremos en tres conceptos importantes para hacer evolucionar tu póker de "puntos" a "líneas":

1.  **Construcción de una Línea Coherente:** Tus acciones (apostar, pasar, subir) cuentan una historia sobre tu rango de manos a tu oponente. Aprende a construir tus acciones para que la historia sea coherente desde el flop hasta el river. ¿Cómo maximizar el bote cuando tienes una mano de valor? ¿Cómo convencer a tu oponente cuando estás faroleando? Domina la construcción de estas líneas.
2.  **Estrategia en Botes de 3-Bet:** Los botes de 3-bet, donde se produce una resubida pre-flop, tienen una dinámica completamente diferente a los botes de subida única (SRP). El SPR (Stack-to-Pot Ratio) es más bajo, lo que obliga a tomar decisiones de compromiso en una etapa más temprana. Aprende las estrategias de turn y river en este entorno especial.
3.  **Geometría del Bote y SPR:** Sé consciente del tamaño del bote y la relación stack-to-pot (SPR), y cómo diseñar los tamaños de apuesta en el flop y el turn para crear el tamaño de bote deseado en el river (por ejemplo, para ir all-in). Este enfoque matemático mejorará drásticamente tu capacidad de planificación.

Al finalizar este capítulo, ya no serás un jugador que se emociona o se desanima con cada carta. Habrás adquirido la perspectiva de un arquitecto que puede ver varios movimientos por delante y diseñar todo el juego.

---

### 3-1: Planificación Coherente del Flop al River

Tus acciones en el póker no deben ser fragmentadas. Una apuesta en el flop, un check en el turn, una subida en el river. Esta serie de acciones debe contar una historia coherente (una línea) a tu oponente sobre tu rango de manos. Si tu oponente cree tu historia, obtendrás el máximo beneficio con manos de valor y robarás el bote con faroles.

**Planificación de Manos de Valor:**
Si tienes una mano de nivel nut, tu objetivo es "hacer que tu oponente vaya all-in en el river". Para ello, debes seguir apostando con un tamaño adecuado en cada calle (flop, turn, river) que tu oponente pueda igualar. Si pasas en el flop para jugar lento y luego haces una gran apuesta en el river, tu oponente se pondrá en guardia y se retirará. Es importante planificar desde el flop, calculando hacia atrás cómo maximizar el bote en el river.

**Planificación de Manos de Farol:**
La línea de farol es similar. Si haces C-bet en el flop y un doble barril en el turn, estás representando que tienes un par superior fuerte o un overpair. Si cae una carta en el river que no contradice tu historia, incluso si tu mano está vacía, puedes completar la historia haciendo una tercera apuesta de farol (triple barril). Si pasas a mitad de camino o usas tamaños de apuesta inconsistentes, la historia se desmoronará y tu oponente descubrirá tu farol.

La clave de la planificación es "pensar en todo tu rango". Es decir, siempre debes pensar "si hago una apuesta de valor en esta situación, ¿con qué manos debería farolear?" Esto equilibra tu estrategia y la hace menos explotable.

En esta sección, practicarás cómo ver desde el flop hasta la acción final del river y construir una línea coherente.

#### 【Ejercicio 61】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** K♠ 8♦ 3♣. Decides hacer C-bet con par superior u overpair.
- **Plan:** Para equilibrar este rango de C-bet, ¿cuál de las siguientes manos es la más adecuada para hacer C-bet como farol?
   ① A♥ Q♥ (proyecto backdoor)
   ② T♠ 9♠ (proyecto de escalera interna)
   ③ 7♣ 6♣ (OESD)

> **Respuesta:** ③ 7♣ 6♣ (OESD)
> **Explicación:** En GTO, al elegir manos de farol, se prioriza la "equidad (potencial de mejora)". A♥Q♥ solo tiene un proyecto backdoor, y T♠9♠ es un proyecto de escalera interna con 4 outs. Por otro lado, 7♣6♣ es un OESD (proyecto de escalera abierta) con 8 outs, lo que la convierte en la mano con mayor equidad. Al incluir una mano de proyecto tan fuerte en el rango de farol, si te igualan, puedes completar tu mano en el turn o river y ganar. Este es el concepto básico de un "semi-farol" y el primer paso en una planificación coherente.

#### 【Ejercicio 62】
- **Situación:** 6-max, 100BB. Abres desde el CO, la BB iguala.
- **Flop:** A♥ T♥ 5♠. Haces C-bet, la BB iguala.
- **Turn:** 2♣.
- **Plan:** El rango de C-bet del flop incluía manos de valor como Ax y semi-faroles como Q♥J♥ (proyecto de color). En esta situación, con el 2♣ irrelevante en el turn, ¿cuál es el plan más apropiado para Q♥J♥ (proyecto fallido)?
   ① Continuar apostando (farol de doble barril)
   ② Pasar y rendirse (check/fold)
   ③ Pasar y subir si el oponente apuesta (check/raise de farol)

> **Respuesta:** ① Continuar apostando (farol de doble barril)
> **Explicación:** En el flop, representaste que tenías un A o un proyecto fuerte. El 2♣ que cayó en el turn no cambió mucho la situación. Si pasas aquí, la coherencia de tu historia se rompe, y tu oponente se dará cuenta de que solo tenías un proyecto. Dado que Q♥J♥ no tiene valor de showdown, continuar apostando para representar Ax es el plan más lógico. El objetivo es hacer que los Tx o pares de mano de tu oponente se retiren.

#### 【Ejercicio 63】
- **Situación:** 9-max, 100BB. Abres desde MP, el BTN iguala.
- **Flop:** Q♦ 8♠ 4♦. Haces C-bet, el BTN iguala.
- **Turn:** A♣.
- **Plan:** El rango de C-bet del flop incluía QQ, 88, 44 (sets). En el turn cayó un A. ¿Cuál es el plan óptimo si tienes un set?
   ① Continuar apostando (protección)
   ② Pasar y ver la acción del oponente (control del bote)
   ③ Apostar poco para sondear al oponente

> **Respuesta:** ② Pasar y ver la acción del oponente (control del bote)
> **Explicación:** En el turn cayó un A. Esta es una buena carta para todo tu rango de C-bet, pero si tienes un set, la situación es diferente. Esta carta fortalece las manos Ax en el rango de tu oponente. Si apuestas aquí, solo te igualarán las manos Ax de tu oponente, y las manos que vencías (8x, 4x) se retirarán. Al pasar, puedes representar que no tienes un A, inducir un farol de tu oponente o hacer que apueste por valor con Ax, y luego resubir en el river. Esta es una planificación avanzada que mira varias calles por delante.

#### 【Ejercicio 64】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** 7♣ 6♦ 2♠. Haces C-bet, la BB iguala.
- **Turn:** K♥. Tú apuestas, la BB iguala.
- **River:** Q♠. La BB pasa.
- **Tu mano:** A♠ A♣ (overpair)
- **Plan:** Has hecho apuestas de valor en dos calles. ¿Cuál es el plan óptimo en el river?
   ① Hacer una tercera apuesta de valor
   ② Pasar y llegar al showdown
   ③ Hacer una apuesta pequeña para valor fino

> **Respuesta:** ① Hacer una tercera apuesta de valor
> **Explicación:** Tu línea ha representado consistentemente que tienes una mano fuerte. Has apostado en el flop y el turn, y en el river cayó una carta irrelevante. Tu oponente ha igualado dos apuestas, y su rango probablemente se centra en pares débiles (7x, 6x) o proyectos fallidos. Tu AA claramente vence a estas manos. Pasar aquí sería perder valor. Para completar la historia, debes hacer una tercera apuesta de valor y extraer el máximo valor de los pares débiles de tu oponente.

#### 【Ejercicio 65】
- **Situación:** 9-max, 100BB. Estás en la BB. El CO abre, y tú igualas.
- **Flop:** J♠ T♦ 6♣. Tú pasas, el CO hace C-bet, y tú igualas.
- **Turn:** 5♠. Tú pasas, el CO apuesta, y tú igualas.
- **River:** 2♥. Tú pasas. El CO hace una tercera apuesta.
- **Tu mano:** T♣ 9♣ (segundo par)
- **Plan:** Tu oponente ha hecho tres apuestas. ¿Deberías igualar como cazafaroles?
   ① Deberías igualar.
   ② Deberías retirarte.
   ③ Deberías subir.

> **Respuesta:** ① Deberías igualar.
> **Explicación:** La línea de tu oponente es un triple barril, lo que significa que su rango está muy polarizado (o una mano monstruosa o un farol completo). Tu mano es un segundo par, y pierdes contra el rango de valor de tu oponente (overpairs, sets, escaleras), pero vences a su rango de farol. Las manos de farol de tu oponente podrían ser proyectos de color fallidos (picas) o A-alto. Tu T♣9♣ no bloquea la escalera (KQ), pero es lo suficientemente fuerte como cazafaroles. Desde la perspectiva de la MDF, retirarse con un segundo par en una situación así sería ser explotado en exceso.

#### 【Ejercicio 66】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** K♥ T♥ 5♠. Tú haces C-bet, la BB iguala.
- **Turn:** 9♥. Tú pasas, la BB también pasa.
- **River:** 2♣. La BB pasa.
- **Tu mano:** A♠ K♣ (par superior)
- **Plan:** En el turn se completó un color, y pasaste con cautela. En el river cayó una carta irrelevante. ¿Cuál es el plan óptimo?
   ① Apostar (apuesta de valor)
   ② Pasar (showdown)
   ③ Apostar poco (apuesta de bloqueo)

> **Respuesta:** ① Apostar (apuesta de valor)
> **Explicación:** En el turn se completó un color, por lo que pasaste para controlar el bote. Esta fue una buena jugada. Sin embargo, tu oponente también pasó, lo que reduce la probabilidad de que tenga un color. Ahora que en el river cayó una carta irrelevante, tu par superior vuelve a tener un alto valor. El rango de tu oponente probablemente incluye pares como Tx o 9x, o proyectos de corazón fallidos. Para extraer valor de estas manos, deberías apostar en el river. Esto también se conoce como una "C-bet retrasada".

#### 【Ejercicio 67】
- **Situación:** 9-max, 100BB. Abres desde MP, el BTN iguala.
- **Flop:** 8♠ 7♠ 4♦. Tú haces C-bet, el BTN iguala.
- **Turn:** A♥. Tú apuestas.
- **Plan:** En el turn cayó una overcard, por lo que decidiste hacer un doble barril con un rango amplio. Para equilibrar este rango de apuestas, ¿qué manos deberías incluir en tu rango de check del turn?
   ① A♠ K♠ (proyecto de color nut + par superior)
   ② 8♥ 8♣ (set en el flop)
   ③ Ambas

> **Respuesta:** ③ Ambas
> **Explicación:** En GTO, no solo el rango de apuestas, sino también el rango de check debe estar equilibrado. Cuando cae un A en el turn, es natural apostar con Ax, pero si apuestas con todas tus manos fuertes, tu rango de check se debilita, lo que le da a tu oponente una oportunidad de explotarte. Por lo tanto, mezclas algunas manos monstruosas como A♠K♠ y 88 en tu rango de check. Esto te permite contraatacar con un check-raise si tu oponente apuesta contra tu check. Esta es una planificación multi-calle equilibrada.

#### 【Ejercicio 68】
- **Situación:** 6-max, 100BB. Estás en la BB. El BTN abre, y tú igualas.
- **Flop:** Q♣ 8♦ 3♠. Tú pasas, el BTN hace C-bet, tú haces check-raise, y el BTN iguala.
- **Turn:** 7♣.
- **Plan:** Hiciste check-raise de semi-farol (p. ej., T9s) en el flop. En el turn cayó una carta irrelevante. ¿Cuál es el plan más coherente a seguir?
   ① Continuar apostando en el turn
   ② Pasar en el turn y apostar en el river
   ③ Pasar en el turn y retirarse

> **Respuesta:** ① Continuar apostando en el turn
> **Explicación:** Al hacer check-raise en el flop, representaste fuertemente que tenías una mano monstruosa como un set o dos pares. El 7♣ que cayó en el turn es una carta irrelevante (rag) que no contradice tu historia. Si pasas aquí, la coherencia de tu historia se rompe, y tu oponente podría darse cuenta de que estabas faroleando. Por lo tanto, incluso si tu mano no se ha completado, continuar apostando en el turn es el plan más coherente. El objetivo es presionar a los overpairs (AA, KK) y Qx de tu oponente y hacer que se retiren.

#### 【Ejercicio 69】
- **Situación:** 9-max, 100BB. Abres desde el CO, la BB iguala.
- **Flop:** A♠ K♠ 5♦. Tú haces C-bet, la BB iguala.
- **Turn:** 2♦. Tú apuestas, la BB iguala.
- **River:** 9♣. La BB pasa.
- **Tu mano:** Q♠ J♠ (proyecto de color fallido)
- **Plan:** Has hecho semi-farol en dos calles. ¿Cuál es el plan óptimo en el river?
   ① Hacer una tercera apuesta de farol
   ② Pasar y rendirse
   ③ Hacer una apuesta pequeña de farol

> **Respuesta:** ① Hacer una tercera apuesta de farol
> **Explicación:** Tu línea ha representado consistentemente que tienes un A o un K fuerte, o un proyecto fuerte. En el river cayó una carta irrelevante (rag), y tu proyecto falló. Si pasas aquí, es como admitir que tu historia era falsa. Tu oponente ha igualado dos apuestas, y su rango probablemente se centra en Ax o Kx débiles, o pares de mano. Es poco probable que estas manos puedan soportar una tercera apuesta grande. Tu mano Q♠ J♠ bloquea la escalera (QJ), lo que la convierte en una buena candidata para un farol. Para completar la historia, deberías hacer un triple barril de farol.

#### 【Ejercicio 70】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** J♥ T♣ 6♥. Tú haces C-bet, la BB iguala.
- **Turn:** 4♠. Tú apuestas, la BB iguala.
- **River:** 3♦. La BB hace donk bet (apuesta primero).
- **Tu mano:** A♥ K♥ (proyecto de color fallido)
- **Plan:** Después de dos calles de farol, tu oponente hizo donk bet. ¿Cuál es el plan óptimo?
   ① Subir (farol)
   ② Retirarse
   ③ Igualar

> **Respuesta:** ① Subir (farol)
> **Explicación:** La donk bet de tu oponente en el river está muy polarizada. Es una apuesta de valor fina con un par débil o un farol para sacarte del bote. Tu mano es A-alto sin valor de showdown, pero funciona como un bloqueador potente. El A♥ bloquea la posibilidad de que tu oponente tenga el color nut, y el K♥ bloquea el segundo color nut. Al resubir con este bloqueador, puedes hacer que las apuestas de valor finas y los faroles de tu oponente se retiren y robar el bote. Esta es una planificación avanzada que explota las debilidades de la línea de tu oponente.

### 3-2: Estrategia en Botes de 3-Bet en el Turn y River

Los botes de 3-bet, donde se produce una resubida pre-flop, son un campo de batalla completamente diferente a los botes de subida única (SRP). La característica más importante de los botes de 3-bet es que el **SPR (Stack-to-Pot Ratio) es significativamente más bajo.**

Por ejemplo, en una partida de cash de 100BB, si abres a 2.5BB, la BB hace un 3-bet a 9BB y tú igualas. En este punto, el bote es de 18.5BB, y los stacks restantes son de 91BB. El SPR en el flop es de aproximadamente 4.9. En comparación con un SPR de flop de aproximadamente 15 en un SRP, se puede ver cuán pequeño es el stack en relación con el bote.

Este SPR bajo tiene los siguientes impactos dramáticos en la estrategia del turn y el river:

1.  **Aumento del compromiso:** Un SPR bajo significa que se requiere una decisión de "ir all-in" en una etapa más temprana. Incluso con manos como par superior, que requerirían cautela en un SRP, a menudo se justifica ir all-in en el flop o turn en un bote de 3-bet.
2.  **Disminución de las implied odds:** Debido a que los stacks son relativamente pequeños, las "implied odds" (ganancias potenciales cuando se completa un proyecto) son menores al perseguir proyectos. Por lo tanto, igualar un 3-bet con manos especulativas (conectores del mismo palo y pares pequeños) es más arriesgado que en un SRP.
3.  **Aumento del valor del par superior:** Debido al bajo SPR, el valor de manos como par superior, kicker superior (TPGK) aumenta relativamente. Las manos que solo podían hacer apuestas de valor en dos calles en un SRP a menudo pueden hacer apuestas de valor en tres calles y aspirar a ir all-in en un bote de 3-bet.
4.  **Riesgo y recompensa del farol:** Dado que el bote es grande, la recompensa de un farol exitoso es grande, pero el riesgo de un farol fallido también es inmenso. Por lo tanto, los faroles en botes de 3-bet requieren una selección de manos más cautelosa (efectos bloqueadores, etc.) y una comprensión profunda del rango del oponente.

En esta sección, aprenderás cómo equilibrar la agresividad y la cautela en el turn y el river en el entorno especial de bajo SPR.

#### 【Ejercicio 71】
- **Situación:** Stacks de 100BB. Abres desde MP, el BTN hace un 3-bet, y tú igualas.
- **Flop:** K♠ T♦ 5♣. Tú pasas, el BTN hace C-bet, y tú igualas.
- **Turn:** 4♣. Tú pasas.
- **Tu mano:** A♠ K♥ (par superior, kicker superior)
- **Plan:** Tienes TPGK en un bote de 3-bet. ¿Cuál es el plan óptimo contra la apuesta de tu oponente en el turn?
   ① Check/call
   ② Check/fold
   ③ Check/raise

> **Respuesta:** ① Check/call
> **Explicación:** En un bote de 3-bet, el valor de TPGK es muy alto. No hay opción de retirarse ante el doble barril de tu oponente. Aunque subir es posible, el rango de tu oponente incluye manos más fuertes que la tuya, como sets (KK, TT, 55) y overpairs (AA). Al igualar, puedes mantener las manos de farol de tu oponente (AQ, AJ, QJ, etc.) en el juego y controlar el bote. Si cae una carta segura en el river, puedes hacer una apuesta de valor o igualar la tercera apuesta de tu oponente.

#### 【Ejercicio 72】
- **Situación:** Stacks de 100BB. Abres desde el BTN, la SB hace un 3-bet, y tú igualas.
- **Flop:** Q♥ 9♠ 6♦. La SB hace C-bet, y tú igualas.
- **Turn:** 8♠. La SB apuesta.
- **Tu mano:** T♠ 7♠ (OESD + proyecto de color)
- **Plan:** Tienes un proyecto combinado monstruoso en un bote de 3-bet. ¿Cuál es el plan óptimo?
   ① Subir (all-in)
   ② Igualar
   ③ Retirarse

> **Respuesta:** ① Subir (all-in)
> **Explicación:** Tienes un proyecto combinado monstruoso con muy alta equidad. En esta situación de bote de 3-bet con SPR bajo, subir (ir all-in) como semi-farol es la jugada más potente. Puedes presionar al máximo las manos de tu oponente, incluso si tienen overpairs (AA, KK) o Qx. Esta jugada maximiza tanto la fold equity como la equidad para ganar si te igualan.

#### 【Ejercicio 73】
- **Situación:** Stacks de 100BB. Estás en la BB. El BTN abre, tú haces un 3-bet, y el BTN iguala.
- **Flop:** A♦ 8♣ 3♠. Tú haces C-bet, y el BTN iguala.
- **Turn:** K♥. Tú apuestas, el BTN iguala.
- **River:** 2♦. Tú pasas.
- **Tu mano:** A♠ Q♠ (par superior)
- **Plan:** Después de hacer apuestas de valor en dos calles, pasaste en el river. ¿Qué haces si tu oponente apuesta?
   ① Igualar (cazafaroles)
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar (cazafaroles)
> **Explicación:** Como 3-bettor, has apostado en dos calles, representando un rango fuerte. Al pasar en el river, le das a tu oponente la oportunidad de farolear. La apuesta de tu oponente podría ser un monstruo que jugó lento o un farol con un proyecto fallido. Tu par superior es lo suficientemente fuerte como para atrapar el farol de tu oponente. En botes de 3-bet, los rangos son más cerrados, y es probable que tu oponente haga un farol si cree que puede hacerte retirar.

#### 【Ejercicio 74】
- **Situación:** Stacks de 100BB. Abres desde el CO, el BTN hace un 3-bet, tú haces un 4-bet, y el BTN iguala.
- **Flop:** J♥ 7♠ 2♦. El SPR es muy bajo.
- **Tu mano:** A♠ K♠.
- **Plan:** Tienes AK en un bote de 4-bet y fallaste el flop. ¿Cuál es el plan óptimo?
   ① Hacer C-bet e ir all-in
   ② Check/fold y rendirse
   ③ Check/call y ver qué pasa

> **Respuesta:** ① Hacer C-bet e ir all-in
> **Explicación:** En un bote de 4-bet, el SPR es extremadamente bajo, y ya estás casi comprometido (committed) pre-flop. Incluso si fallas el flop con AK, tu rango aún contiene muchas manos como AA, KK, QQ, lo que hace que tu rango general sea ventajoso en este board. Al hacer C-bet, puedes hacer que los pares de mano medios (TT-88) de tu oponente se retiren. Si tu oponente resube, ir all-in es la jugada estándar. Esta es la estrategia más simple para maximizar la fold equity.

#### 【Ejercicio 75】
- **Situación:** Stacks de 100BB. Abres desde el BTN, la BB hace un 3-bet, y tú igualas. El flop es T♠ 9♠ 6♥. La BB hace C-bet, y tú igualas.
- **Turn:** 5♦. La BB apuesta, y tú igualas.
- **River:** A♣. La BB pasa.
- **Tu mano:** 8♠ 7♠ (escalera completada en el flop)
- **Plan:** Tu oponente apostó dos veces y pasó en el river. ¿Cuál es el plan óptimo?
   ① Apostar (apuesta de valor)
   ② Pasar (showdown)
   ③ Apostar poco (para ver qué hace el oponente)

> **Respuesta:** ① Apostar (apuesta de valor)
> **Explicación:** Completaste una escalera en el flop y has estado jugando lento (slow playing) igualando las dos apuestas de tu oponente. En el river cayó un A, y tu oponente pasó. Esto sugiere que tu oponente teme al A o se ha rendido. El rango de tu oponente podría incluir overpairs (JJ-AA), Tx, o proyectos fallidos. Tu escalera vence a estas manos, lo que la convierte en una excelente oportunidad para una apuesta de valor. Tu oponente podría igualar tu apuesta, confundiéndola con un farol o una apuesta de valor fina con un A.

#### 【Ejercicio 76】
- **Situación:** Stacks de 100BB. Abres desde MP, el BTN hace un 3-bet, y tú igualas.
- **Flop:** K♦ Q♦ 5♣. Tú pasas, el BTN hace C-bet, y tú igualas.
- **Turn:** 2♣. Tú pasas, el BTN apuesta, y tú igualas.
- **River:** 9♥. Tú pasas, el BTN va all-in.
- **Tu mano:** K♥ J♥ (par superior)
- **Plan:** Has igualado dos veces en un bote de 3-bet. ¿Qué haces ante un all-in en el river?
   ① Igualar
   ② Retirarse
   ③ Leer la mano del oponente

> **Respuesta:** ② Retirarse
> **Explicación:** Tu oponente, el 3-bettor, ha hecho tres apuestas y finalmente ha ido all-in. Esta línea representa una mano extremadamente fuerte. El rango de valor de tu oponente incluye sets (KK, QQ, 55), dos pares (KQ) y overpairs (AA). Tu par superior pierde contra todas estas manos. Aunque la posibilidad de un farol completo no es cero, igualar con par superior en esta situación es muy arriesgado. En botes de 3-bet, el par superior tiene un alto valor, pero ante una acción tan fuerte del oponente, a veces es necesario tener el coraje de retirarse.

#### 【Ejercicio 77】
- **Situación:** Stacks de 100BB. Abres desde el BTN, la BB hace un 3-bet, y tú igualas.
- **Flop:** 8♥ 7♣ 4♥. La BB hace C-bet, y tú igualas.
- **Turn:** A♠. La BB pasa.
- **Tu mano:** 9♠ 9♣ (par de mano)
- **Plan:** Tu oponente pasó en el turn después de que cayó un A. ¿Cuál es el plan óptimo?
   ① Apostar
   ② Pasar
   ③ Retirarse

> **Respuesta:** ① Apostar
> **Explicación:** Tu oponente hizo C-bet en el flop en un bote de 3-bet, pero pasó en el turn después de que cayó un A. Esto sugiere fuertemente que no tiene un A. Tu mano 99 tiene valor de showdown, y apostar aquí es una forma de "flotar" y llevarte el bote que tu oponente ha abandonado. Puedes hacer que los pares de mano (TT-QQ) y los proyectos fallidos de tu oponente se retiren. Esta es una acción agresiva para tomar la iniciativa.

#### 【Ejercicio 78】
- **Situación:** Stacks de 100BB. Estás en la BB. El CO abre, tú haces un 3-bet, y el CO iguala.
- **Flop:** T♦ 6♠ 2♣. Tú haces C-bet, y el CO iguala.
- **Turn:** 5♦. Tú apuestas, y el CO iguala.
- **River:** K♥. Tú pasas.
- **Tu mano:** A♠ T♠ (par superior)
- **Plan:** Pasaste en el river después de que cayó una overcard. ¿Qué haces si tu oponente apuesta?
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Has apostado en dos calles y pasaste en el river después de que cayó una overcard. Esta es una decisión razonable para controlar el bote. Si tu oponente apuesta aquí, podría ser una apuesta de valor con Kx o un farol si cree que tienes miedo al K. Tu par superior es lo suficientemente fuerte como para atrapar el farol de tu oponente. En botes de 3-bet, los cazafaroles en el river son muy importantes.

#### 【Ejercicio 79】
- **Situación:** Stacks de 100BB. Abres desde MP, el BTN hace un 3-bet, y tú igualas.
- **Flop:** J♠ T♠ 8♣. Tú pasas, el BTN hace C-bet, y tú igualas.
- **Turn:** 2♦. Tú pasas, el BTN apuesta, y tú igualas.
- **River:** 3♣. Tú pasas.
- **Tu mano:** Q♠ 9♠ (proyecto de escalera de color fallido)
- **Plan:** No conectaste nada en el river. ¿Qué haces si tu oponente apuesta?
   ① Subir (farol)
   ② Retirarse
   ③ Igualar

> **Respuesta:** ① Subir (farol)
> **Explicación:** Tu mano es Q-alto sin valor de showdown, pero tiene bloqueadores potentes en este board. La Q y el 9 bloquean las escaleras (KQ, 97) de tu oponente, y las picas reducen la probabilidad de que tu oponente tenga un farol de proyecto de color. Si tu oponente hace una tercera apuesta en el river, su rango está polarizado. Al resubir aquí, puedes hacer que las apuestas de valor finas (overpairs, etc.) y los faroles débiles de tu oponente se retiren y robar el bote. Esta es una jugada muy avanzada que demuestra la importancia de los bloqueadores en botes de 3-bet.

#### 【Ejercicio 80】
- **Situación:** Stacks de 100BB. Abres desde el BTN, la BB hace un 3-bet, y tú igualas.
- **Flop:** A♥ K♦ 7♠. La BB hace C-bet, y tú igualas.
- **Turn:** Q♣. La BB apuesta, y tú igualas.
- **River:** J♥. La BB va all-in.
- **Tu mano:** T♠ 9♠ (escalera completada en el river)
- **Plan:** Tu oponente ha hecho tres apuestas y finalmente ha ido all-in. Has conectado una escalera en el river. ¿Qué deberías hacer?
   ① Igualar
   ② Retirarse
   ③ Igualar sin pensarlo dos veces

> **Respuesta:** ① Igualar
> **Explicación:** Has conectado una escalera en el river, pero el board tiene A, K, Q, J, lo que significa que tu oponente podría tener la misma escalera (split pot). El rango de tu oponente también incluye sets (AA, KK) y dos pares (AK, AQ, AJ), que pierden contra tu escalera. La posibilidad de un farol también existe. Por lo tanto, esta no es una situación de "igualar sin pensarlo dos veces", sino una decisión de igualar que requiere una consideración cuidadosa. Sin embargo, dado que vences a muchas de las manos de valor de tu oponente y existe la posibilidad de un farol, retirarse no es una opción. Igualar es la decisión correcta.

---

## Capítulo Final: Ejercicios Integrales

Bienvenido al capítulo final de "Ejercicios de Estrategia GTO de Turn y River 100". En este capítulo, movilizarás todo el conocimiento que has adquirido y te enfrentarás a problemas integrales en formato de juego real.

El doble barril en el turn, las apuestas de valor y los faroles en el river, la teoría del cazafaroles y la planificación multi-calle. En situaciones donde estos elementos se entrelazan de manera compleja, este capítulo pondrá a prueba tu capacidad para derivar la solución óptima de GTO.

En cada problema, no se trata solo de elegir la acción correcta, sino de poder explicar "por qué esa acción es óptima" utilizando conceptos como el rango del oponente, los bloqueadores y la geometría del bote. Aborda los problemas imaginando una historia coherente desde el flop hasta el final del river.

Al finalizar estos 10 ejercicios, habrás completado una sólida armadura lógica para dominar el turn y el river. Ahora, comencemos tu desafío final.

---

#### 【Ejercicio 91】
- **Situación:** 9-max, 100BB. Abres desde MP, el BTN iguala.
- **Flop:** Q♥ 8♠ 4♥. Tú haces C-bet, el BTN iguala.
- **Turn:** 3♣. Tú apuestas, el BTN iguala.
- **River:** 2♦. Tú pasas. Luego el BTN apuesta el tamaño del bote.
- **Tu mano:** A♥ Q♣ (par superior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Pasaste en el river y te enfrentas a la apuesta de tu oponente. La línea de tu oponente es igualar en el flop y el turn, y luego apostar en el river. Esto sugiere un rango polarizado de monstruos (sets, dos pares) o faroles (proyectos fallidos, etc.). Tu par superior funciona como un cazafaroles. Especialmente, tu A♥ bloquea las combinaciones de proyectos de color de tu oponente, lo que aumenta ligeramente la probabilidad de que tu oponente esté faroleando. Desde la perspectiva de la MDF, el par superior está en el rango de igualar.

#### 【Ejercicio 92】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** J♠ T♦ 6♣. La BB pasa, tú haces C-bet, la BB iguala.
- **Turn:** 9♠. La BB pasa, tú apuestas, la BB iguala.
- **River:** 8♦. La BB pasa.
- **Tu mano:** A♠ K♠ (escalera completada en el river)
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote)
   ② Pasar
   ③ Apostar poco (25% del bote)

> **Respuesta:** ① Apostar (tamaño del bote)
> **Explicación:** En el river se completó una escalera de 4 cartas. Tienes una escalera K-alto, que no es la nut. Tu oponente ha igualado dos apuestas, y su rango probablemente incluye Qx (escalera nut) o pares como Jx, Tx. Si pasas aquí, perderás valor de los pares de tu oponente. Al hacer una apuesta grande, puedes representar que tienes la escalera Q-alto y extraer valor de las escaleras más débiles, dos pares y sets. Esta es una apuesta de valor.

#### 【Ejercicio 93】
- **Situación:** 9-max, 100BB. Estás en la BB. El CO abre, y tú igualas.
- **Flop:** A♦ K♦ 5♣. Tú pasas, el CO hace C-bet, y tú igualas.
- **Turn:** Q♣. Tú pasas, el CO apuesta, y tú igualas.
- **River:** J♣. Tú pasas.
- **Tu mano:** T♠ 9♠ (escalera completada en el river)
- **¿Cuál es tu elección óptima?**
   ① Check/raise (all-in)
   ② Check/call
   ③ Donk bet (apostar primero)

> **Respuesta:** ③ Donk bet (apostar primero)
> **Explicación:** Has completado una escalera en el river, y el board también tiene potencial de color. Tu oponente ha apostado dos veces, y su rango es fuerte. Si pasas aquí, tu oponente podría pasar también, perdiendo valor. En GTO, en una situación así, hacer una donk bet es una estrategia efectiva. Al apostar primero, puedes sorprender a tu oponente y extraer valor de manos como dos pares, sets o colores débiles.

#### 【Ejercicio 94】
- **Situación:** 6-max, 100BB. Abres desde el CO, el BTN hace un 3-bet, y tú igualas.
- **Flop:** T♥ 8♠ 4♥. Tú pasas, el BTN hace C-bet, y tú igualas.
- **Turn:** 3♠. Tú pasas, el BTN apuesta, y tú igualas.
- **River:** 9♦. Tú pasas.
- **Tu mano:** J♥ J♣ (overpair)
- **¿Cuál es tu elección óptima?**
   ① Check/call
   ② Check/fold
   ③ Check/raise

> **Respuesta:** ① Check/call
> **Explicación:** Estás en el river de un bote de 3-bet. Tu oponente ha apostado dos veces, y es probable que haga una tercera apuesta en el river. Tu overpair JJ ya no es una mano fuerte debido a los muchos proyectos que se completaron en el board. Sin embargo, el rango de tu oponente también incluye faroles como AK, AQ. Tu mano es lo suficientemente fuerte como para atrapar estos faroles. Considerando la MDF, igualar con este overpair es la jugada estándar como cazafaroles.

#### 【Ejercicio 95】
- **Situación:** 9-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** 6♣ 5♣ 2♠. La BB pasa, tú haces C-bet, la BB iguala.
- **Turn:** A♠. La BB pasa, tú apuestas, la BB iguala.
- **River:** K♠. La BB pasa.
- **Tu mano:** 7♠ 8♠ (color completado en el river)
- **Plan:** Tu oponente igualó en el flop húmedo y en el turn con overcard. Quieres obtener valor. ¿Cuál es el tamaño de apuesta óptimo?
   ① Apuesta pequeña (33% del bote)
   ② Apuesta mediana (75% del bote)
   ③ Overbet (150% del bote)

> **Respuesta:** ① Apuesta pequeña (33% del bote)
> **Explicación:** Has completado un color en el river, pero no es el nut. El board tiene dos overcards, A y K, y tu oponente podría tener Ax o Kx, o incluso AA, KK. También es posible que tenga un color más alto. Si haces una apuesta grande aquí, solo te igualarán manos más fuertes que la tuya. Al hacer una apuesta pequeña, puedes extraer valor fino de las manos Ax o Kx de tu oponente, o de pares como 6x, 5x.

#### 【Ejercicio 96】
- **Situación:** 6-max, 100BB. Abres desde MP, la BB iguala.
- **Flop:** K♠ Q♦ 5♠. Tú haces C-bet, la BB iguala.
- **Turn:** 4♣. Tú apuestas, la BB iguala.
- **River:** 3♥. Tú pasas. La BB apuesta el tamaño del bote.
- **Tu mano:** A♠ K♣ (par superior, kicker superior)
- **¿Cuál es tu elección óptima?**
   ① Igualar
   ② Retirarse
   ③ Subir

> **Respuesta:** ① Igualar
> **Explicación:** Pasaste en el river y te enfrentas a una gran apuesta de tu oponente. La línea de tu oponente es igualar dos veces y luego apostar en el river. Esto sugiere un monstruo que jugó lento o un farol con un proyecto fallido (proyecto de color de picas, etc.). Tu par superior, kicker superior, es la mano perfecta para atrapar el farol de tu oponente. Especialmente, tu K♠ bloquea las combinaciones de proyectos de color de picas de tu oponente, lo que aumenta ligeramente la probabilidad de que tu oponente esté faroleando. Considerando la MDF, igualar es la decisión correcta.

#### 【Ejercicio 97】
- **Situación:** 9-max, 100BB. Abres desde UTG, MP iguala.
- **Flop:** J♠ T♦ 9♣. Tú haces C-bet, MP iguala.
- **Turn:** 8♠. Tú apuestas, MP sube, y tú igualas.
- **River:** 2♥. Tú pasas.
- **¿Cuál es la mano más probable para tu oponente (MP)?**
   ① Escalera (KQ)
   ② Set (JJ, TT, 99)
   ③ Farol (proyecto de color de picas)

> **Respuesta:** ① Escalera (KQ)
> **Explicación:** Tu oponente igualó la C-bet en un flop húmedo y luego te resubió en el turn, que también era húmedo. Esta línea representa una mano hecha muy fuerte. Si tu oponente tuviera un set, probablemente habría hecho check-raise en el flop. Si fuera un farol de proyecto de color de picas, probablemente habría continuado apostando en el river. La explicación más razonable para la subida en el turn es que completaron una escalera con KQ. Igualaron con un OESD en el flop y completaron la nut en el turn.

#### 【Ejercicio 98】
- **Situación:** 6-max, 100BB. Abres desde el BTN, la BB iguala.
- **Flop:** A♥ 8♣ 3♥. La BB pasa, tú haces C-bet, la BB iguala.
- **Turn:** 7♠. La BB pasa, tú apuestas, la BB iguala.
- **River:** 6♦. La BB pasa.
- **Tu mano:** K♥ J♥ (proyecto de color fallido)
- **¿Cuál es tu elección óptima?**
   ① Apostar (tamaño del bote, farol)
   ② Pasar
   ③ Apostar poco (farol)

> **Respuesta:** ① Apostar (tamaño del bote, farol)
> **Explicación:** Has estado haciendo semi-farol en el flop y el turn. En el river, tu proyecto falló, y tu mano es K-alto sin valor de showdown. Sin embargo, tu línea ha representado consistentemente que tienes una mano fuerte. Tu oponente ha igualado dos apuestas, y su rango probablemente se centra en Ax débil o 8x. Estas manos son propensas a retirarse ante una tercera apuesta grande. Tu mano K♥ J♥ bloquea las combinaciones de proyectos de color de tu oponente, lo que la convierte en una buena candidata para un farol. Esta es una excelente oportunidad para completar un triple barril de farol.

#### 【Ejercicio 99】
- **Situación:** Torneo con 40BB. Abres desde el CO, la BB iguala.
- **Flop:** T♠ 9♦ 5♣. El bote es de 5.5BB. El SPR es de aproximadamente 6.3.
- **Tu mano:** A♠ A♣ (overpair). Haces C-bet (3BB), la BB iguala.
- **Turn:** 8♠. El bote es de 11.5BB. El SPR es de aproximadamente 2.8. La BB pasa.
- **¿Cuál es la acción óptima en esta situación de SPR bajo?**
   ① Apostar (all-in)
   ② Pasar
   ③ Apostar poco (4BB)

> **Respuesta:** ① Apostar (all-in)
> **Explicación:** Después de la C-bet en el flop y el call, el SPR en el turn ha bajado a aproximadamente 2.8. Aunque en el turn se abrió un proyecto de escalera, tu overpair AA sigue siendo fuerte. Cuando el SPR es inferior a 3, ya no es el momento de pensar en el control del bote. Debes comprometerte con el bote y aplicar la máxima presión. Al ir all-in aquí, obligas a tu oponente a pagar el precio máximo por sus proyectos y puedes hacer que los pares débiles se retiren. Una apuesta pequeña le daría a tu oponente buenas odds, lo cual es la peor opción.

#### 【Ejercicio 100】
- **Situación:** Stacks de 100BB. Estás en la BB. El BTN abre, tú haces un 3-bet, y el BTN iguala.
- **Flop:** K♠ 7♠ 2♦. Tú haces C-bet, y el BTN iguala.
- **Turn:** 3♦. Tú apuestas, y el BTN iguala.
- **River:** Q♣. Tú apuestas.
- **Tu mano:** A♠ 5♠ (el proyecto de color nut falló)
- **¿Cuál es el propósito de esta apuesta en el river?**
   ① Apuesta de valor
   ② Farol
   ③ Apuesta de protección

> **Respuesta:** ② Farol
> **Explicación:** Has estado haciendo semi-farol en un bote de 3-bet en el flop y el turn. En el river, tu proyecto falló, y tu mano es A-alto sin valor de showdown. Sin embargo, tu línea ha representado consistentemente que tienes una mano fuerte. La Q♣ que cayó en el river es una carta que fortalece las manos como AQ o KQ en tu rango, lo que la hace adecuada para continuar con un farol. Esta apuesta en el river es un farol como la etapa final de un plan multi-calle, con el objetivo de hacer que los Kx o pares de mano (88-JJ) de tu oponente se retiren.

---

# Conclusión

Gracias por completar los "Ejercicios de Estrategia GTO de Turn y River 100".

A través de estos 100 ejercicios, deberías haber tocado el núcleo de la estrategia GTO en el turn y el river, donde se generan la mayoría de las ganancias (o pérdidas) en el póker. Ya no eres el jugador que se paralizaba después del flop.

- **Juego del Turn:** Ahora deberías ser capaz de leer lógicamente el impacto de la carta del turn en la textura del board y en los rangos de ambos jugadores, y decidir si hacer un doble barril o pasar.
- **Decisiones del River:** Habrás adquirido la capacidad de tomar decisiones en el river, como apuestas de valor, faroles y cazafaroles, basándote en razones claras como los bloqueadores y el rango probable del oponente.
- **Perspectiva Multi-calle:** Y lo más importante, habrás experimentado la importancia de una "línea coherente", donde las acciones del flop se conectan con las decisiones del river. Este es el mayor activo que has ganado con este libro.

El póker nunca se mejora con una colección fragmentada de conocimientos. La capacidad de construir una estrategia como una línea continua desde el pre-flop hasta el river es indispensable. El "pensamiento multi-calle" que has adquirido en este libro hará que tu póker sea más profundo y robusto.

Por supuesto, GTO no es una magia infalible. Sin embargo, es una "estrella polar estratégica" a la que siempre puedes recurrir. Al practicar con esta estrella polar y ajustar tu estrategia (explotar) según las tendencias de tu oponente, tu póker evolucionará infinitamente.

Por favor, pon a prueba los conocimientos y la perspectiva que has adquirido con este ejercicio en tus partidas caseras o en torneos, y experimenta su efectividad.

---

Gracias por leer hasta el final.

Los ejercicios de Nanapoke están diseñados para **entrenar el pensamiento práctico y las habilidades de toma de decisiones** al enfatizar "resolver" sobre "leer".

El póker no es solo un juego; es un "entrenamiento para la toma de decisiones" que se aplica a los negocios y a la vida.
Seguiré contribuyendo a tu aprendizaje a través de materiales educativos y artículos prácticos y especializados.

👉 Obtén las últimas actualizaciones en [Twitter (@7poke_poker)](https://twitter.com/7poke_poker) y en español en [@zenpoker_es](https://x.com/zenpoker_es)
👉 Ve otros libros en mi [Página de Publicaciones de Kindle](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3A%E3%83%8A%E3%83%8A%E3%83%9D%E3%82%B1)

¡Espero verte en el próximo ejercicio o artículo!
