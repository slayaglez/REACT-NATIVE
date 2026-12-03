# REACT-NATIVE · Dossier UT2

Proyecto Expo único: `dossier-react-native/`. Todas las prácticas se abren desde el índice (`src/app/index.tsx`).
Cada ruta de `src/app/practicaXX.tsx` reexporta una pantalla de `src/screens/`.

Arranque: `cd dossier-react-native && npx expo start` y pulsar `a` con el emulador abierto.

---

## Práctica 1. Hola mundo

**Procedimiento:** pantalla `src/screens/HolaMundoScreen.tsx` con un `View` y un `Text` que muestra «¡Hola mundo! Soy Sebastián». Estilos con `StyleSheet.create()`: fondo `lightpink`, `flex: 1`, `justifyContent: 'center'` y `alignItems: 'center'`. La ruta `src/app/practica01.tsx` la exporta.

**Captura:**

<img src="capturas/practica1.jpg" alt="Práctica 1" width="250">

**Problemas encontrados:** —

**Estado:** ✅ Completada

## Práctica 2. Contador con dos botones

**Procedimiento:** estado `contador` con `useState(0)` y dos `Button`: «Incrementar» (`setContador(n => n + 1)`) y «Decrementar» (`setContador(n => n - 1)`). El valor se muestra en un `Text`. El contenedor personaliza el color de fondo, el color del borde (`borderColor`, `borderWidth`) y redondea las esquinas con `borderRadius`. Ruta: `src/app/practica02.tsx`.

**Captura:**

<img src="capturas/practica2.jpg" alt="Práctica 2" width="250">

**Problemas encontrados:** el `Button` nativo no admite estilos de `View`; solo se ha cambiado su `color`.

**Estado:** ✅ Completada

## Práctica 3. `InicioScreen` y estilos separados

**Procedimiento:** el contador de la práctica 2 se ha movido a `src/screens/InicioScreen.tsx`, con sus estilos en `StyleSheet.create()`. El «Hola mundo» se ha conservado en `src/screens/HolaMundoScreen.tsx`. Las rutas de `src/app/` solo enlazan a las pantallas:

```tsx
// src/app/practica03.tsx
export { default } from '../screens/InicioScreen';
```

Como ya se ha creado el índice general (apartado «Estructura de carpetas»), `src/app/index.tsx` es el menú de prácticas en vez de mostrar `<InicioScreen />` directamente.

**Captura:**

<img src="capturas/practica3.jpg" alt="Práctica 3" width="250">

**Problemas encontrados:** —

**Estado:** ✅ Completada

## Práctica 4. Tres cajas

**Procedimiento:** componente reutilizable `src/components/Caja.tsx` (100 × 100) que recibe por propiedades `nombre` y `bg` (color de fondo, `green` por defecto) y combina estilos con `style={[styles.caja, { backgroundColor: bg }]}`. La pantalla `src/screens/PrincipalScreen.tsx` muestra el texto «Contenedor Principal» y un `View` escenario con `flex: 1` que contiene tres `Caja` de colores distintos (rojo, azul y verde por defecto). Ruta: `src/app/practica04.tsx`.

**Captura:**

<img src="capturas/practica4.jpg" alt="Práctica 4" width="250">

**Problemas encontrados:** —

**Estado:** ✅ Completada

## Práctica 5. Modificar `flex` dinámicamente

**Procedimiento:** nuevo componente `src/components/CajaFlex.tsx`, una variante de `Caja` sin altura fija (con `height: 100` el `flex` apenas se notaría). Recibe por propiedades `nombre`, `bg`, el valor actual `valorFlex` y dos funciones (`onMas` y `onMenos`), y aplica `{ flex: valorFlex }` a su `View`. La pantalla `src/screens/Practica5.tsx` guarda tres estados independientes (`flex1`, `flex2`, `flex3`, empezando en 1) y pasa a cada caja sus funciones: `n => n + 1` para aumentar y `n => Math.max(0, n - 1)` para disminuir sin bajar de 0. Cada caja muestra su valor actual y el escenario reparte el espacio vertical en proporción a esos valores. `Caja` y la práctica 4 no se modifican. Ruta: `src/app/practica05.tsx`.

**Captura:**

<img src="capturas/practica5.jpg" alt="Práctica 5" width="250">

**Problemas encontrados:** —

**Estado:** ✅ Completada

## Práctica 6. Sustituir los botones

**Procedimiento:** nuevo componente `src/components/CajaFlexAlert.tsx`, copia de `CajaFlex` en la que los dos `Button` se sustituyen por componentes táctiles personalizados (fondo `navy`, borde negro, ancho fijo y texto en blanco y negrita):

- **`flex + 1`** → `TouchableHighlight` con `underlayColor="#bebebe"`. Al pulsarlo muestra una alerta con `` Alert.alert('Flex', `Creció ${nombre}`) `` y llama a `onMas()`.
- **`flex - 1`** → `TouchableOpacity` con `activeOpacity={0.5}` que llama a `onMenos()`.

La pantalla `src/screens/Practica6.tsx` reutiliza la lógica de la práctica 5 (tres estados independientes y `Math.max(0, n - 1)` para no bajar de 0), pero importa `CajaFlexAlert`. `CajaFlex` y la práctica 5 no se modifican. Ruta: `src/app/practica06.tsx`.

**Captura:**

<img src="capturas/practica6.jpg" alt="Práctica 6" width="250">

**Problemas encontrados:** `TouchableHighlight` solo admite un hijo y no muestra el resaltado si no tiene `onPress`.

**Estado:** ✅ Completada

## Práctica 7. Nombre y estilos personalizados

**Procedimiento:** nuevo componente `src/components/CajaEstilo.tsx`, basado en `CajaFlexAlert`, que añade una propiedad opcional `style?: StyleProp<ViewStyle>`. El estilo recibido se combina con el de por defecto en un array:

```tsx
<View style={[styles.caja, { backgroundColor: bg, flex: valorFlex }, style]}>
```

Como `style` va el último, sus propiedades sobrescriben las repetidas de `styles.caja`. La pantalla `src/screens/Practica7.tsx` muestra tres cajas con su nombre:

- **Caja A:** sin `style`, con el aspecto por defecto.
- **Caja B:** esquinas redondeadas (`borderRadius: 20`) y borde dorado más grueso (`borderWidth: 7`).
- **Caja C:** borde blanco discontinuo (`borderStyle: 'dashed'`) y muy redondeado.

Se mantiene la lógica de `flex` de las prácticas 5 y 6. Ruta: `src/app/practica07.tsx`.

**Captura:**

<img src="capturas/practica7.jpg" alt="Práctica 7" width="250">

**Problemas encontrados:** el orden del array de estilos importa: si `style` se coloca antes que el estilo por defecto, no sobrescribe nada.

**Estado:** ✅ Completada

## Práctica 8. Círculos dinámicos

**Procedimiento:** nuevo componente reutilizable `src/components/BotonControl.tsx`, un botón personalizado con `TouchableOpacity` (recibe `texto`, `color`, `onPress` y un `activo` opcional que añade un borde blanco). La pantalla `src/screens/Practica8.tsx` guarda tres estados:

- `circulos`: lista de `{ id, color }`, vacía al principio.
- `envolver`: alterna `flexWrap` entre `'wrap'` y `'nowrap'`.
- `enFila`: alterna `flexDirection` entre `'row'` y `'column'`.

«Agregar círculo» añade un elemento con un color calculado a partir de su número; cada canal RGB se limita con `Math.min(255, valor)`. Los círculos se pintan con `map`, usando el `id` como `key` estable, y el texto de los otros dos botones indica el valor activo. Ruta: `src/app/practica08.tsx`.

**Captura:**

<img src="capturas/practica8.jpg" alt="Práctica 8" width="250">

**Problemas encontrados:** con `nowrap` los círculos que no caben se salen del escenario en lugar de pasar a la siguiente línea, que es justo el efecto que se quiere observar.

**Estado:** ✅ Completada

## Práctica 9. Distribución, alineación e imágenes

**Procedimiento:** la pantalla `src/screens/Practica9.tsx` contiene:

- Un `TextInput` controlado para escribir el valor de `justifyContent`. Los valores admitidos se definen con un tipo unión (`NonNullable<ViewStyle['justifyContent']>`) y una función `esJustificacion` que actúa como *type guard*. Solo se aplica un valor válido; si no lo es, el borde del campo se pone rojo y se mantiene el último correcto.
- Una fila de `BotonControl` (contenedor anidado con `flexDirection: 'row'`) para elegir `alignItems`: `flex-start`, `center`, `flex-end` o `stretch`. El botón activo se resalta.
- Un texto con la alineación activa (`justifyContent` y `alignItems`).
- Un escenario con `flexWrap: 'nowrap'` y tres imágenes: `icon.png` y `react-logo.png` cargadas con `require` desde `assets/images/`, y una remota con `{ uri: 'https://reactnative.dev/img/tiny_logo.png' }`.

Las imágenes usan `minWidth` en lugar de `width` y `resizeMode: 'contain'` para que el efecto de `stretch` se aprecie. Ruta: `src/app/practica09.tsx`.

**Captura:**

<img src="capturas/practica9.jpg" alt="Práctica 9" width="250">

**Problemas encontrados:**

- La ruta de `require` debe ser estática; no se puede construir con una variable.
- Un `string` cualquiera no se puede asignar a `justifyContent` en TypeScript, por eso hace falta el tipo unión y la comprobación.
- Con un `width` fijo en las imágenes, `alignItems: 'stretch'` no tiene efecto visible.

**Estado:** ✅ Completada

## Práctica 9.1. Imagen aleatoria

**Procedimiento:** la pantalla `src/screens/Practica9_1.tsx` define la colección `imagenes`, un array de cuatro objetos `{ nombre, source }` cuyas imágenes se cargan con `require` desde `assets/images/portavoces/`. El estado `indice` (`useState(0)`) indica cuál se muestra. El botón «Imagen aleatoria», que reutiliza `BotonControl`, lo cambia con:

```tsx
setIndice(Math.floor(Math.random() * imagenes.length));
```

Debajo de la imagen (250 × 250, `resizeMode: 'cover'`) aparecen su nombre y su posición en la colección, por ejemplo «Ada (4/4)». Ruta: `src/app/practica09_1.tsx`.

**Captura:** _pendiente_ <!-- <img src="capturas/practica9_1.jpg" alt="Práctica 9.1" width="250"> -->

**Problemas encontrados:**

- La primera versión, hecha a partir de la práctica 9, tenía errores de sintaxis y usaba estados y funciones sin definir. Se ha simplificado para dejar solo lo que pide el enunciado.
- Una de las imágenes se llamaba `images.jpeg` y el `require` buscaba `sanchez.jpeg`. Se ha renombrado el archivo.
- El azar puede repetir la imagen actual; en ese caso parece que el botón no hace nada.

**Estado:** ✅ Completada

## Práctica 10. Calculadora

**Procedimiento:** nuevo componente reutilizable `src/components/BCalc.tsx`, una tecla redondeada con `TouchableOpacity` que recibe `nombre`, `bg` (gris oscuro por defecto), `length` (ancho, 70 por defecto) y `onPress`. La pantalla `src/screens/Practica10.tsx` muestra el resultado y cinco filas de teclas con `flexDirection: 'row'`; la tecla `0` es más ancha con `length={150}`. El resultado usa `numberOfLines={1}` y `adjustsFontSizeToFit` para que los números largos quepan.

La lógica utiliza cuatro estados:

- `pantalla`: texto que se muestra.
- `anterior`: primer operando, o `null` si no hay ninguno.
- `operador`: operación pendiente, o `null`.
- `nuevo`: indica si el siguiente dígito empieza un número nuevo.

Las operaciones (`+`, `-`, `X`, `/`) se resuelven con un `switch`, sin `eval`, y se pueden encadenar. También funcionan `AC`, `+-`, `%` y el punto decimal, que no se puede repetir. Ruta: `src/app/practica10.tsx`.

**Captura:** _pendiente_ <!-- <img src="capturas/practica10.jpg" alt="Práctica 10" width="250"> -->

**Problemas encontrados:**

- El texto es negro por defecto y no se veía sobre el fondo oscuro. Se ha fijado el fondo en negro y el texto en blanco.
- Los decimales en JavaScript no son exactos (`0.1 + 0.2`). La función `formatear` redondea con `toPrecision(12)`.
- Dividir entre 0 no lanza un error, devuelve `Infinity`. Se comprueba con `isFinite` y se muestra «Error».

**Estado:** ✅ Completada

## Práctica 11. Hook personalizado para la calculadora

**Procedimiento:** se ha extraído de la calculadora de la práctica 10 toda la lógica que no es JSX a un hook personalizado, `src/hooks/useCalculadora.ts`. Un hook personalizado es una función cuyo nombre empieza por `use` y que llama a otros hooks (aquí `useState`). Así el componente solo describe la interfaz y el hook se encarga del funcionamiento.

El hook contiene los cuatro estados (`pantalla`, `anterior`, `operador` y `nuevo`), las funciones auxiliares `formatear` y `calcular`, y las acciones de las teclas. Solo devuelve lo que la pantalla necesita:

```ts
return { pantalla, pulsarNumero, pulsarOperador, pulsarIgual, limpiar, cambiarSigno, porcentaje };
```

`anterior`, `operador`, `nuevo`, `calcular` y `formatear` quedan encapsulados dentro del hook. La pantalla `src/screens/Practica11.tsx` obtiene esos valores con desestructuración (`const { pantalla, ... } = useCalculadora();`) y reutiliza sin cambios el JSX y el componente `BCalc` de la práctica 10. La práctica 10 se conserva intacta. Ruta: `src/app/practica11.tsx`.

**Captura:** _pendiente_ <!-- <img src="capturas/practica11.jpg" alt="Práctica 11" width="250"> -->

**Problemas encontrados:**

- Al copiar la pantalla de la práctica 10 se quedaron el `import { useState }`, que ya no se usaba, y el título antiguo. Se han corregido.

**Estado:** ✅ Completada

## Práctica 12. Color aleatorio con confirmación

**Procedimiento:** la pantalla `src/screens/Practica12.tsx` guarda el color de fondo en un estado, `const [fondo, setFondo] = useState('white')`, y lo aplica al contenedor con un array de estilos: `[styles.contenedor, { backgroundColor: fondo }]`. Los colores posibles están en un array `colores` declarado fuera del componente, porque no cambian.

Al pulsar el botón, la función `cambiarFondo` elige un color al azar con `randomColor()` y muestra un diálogo nativo con `Alert.alert()`:

```tsx
Alert.alert(`Cambiar el fondo a ${propuesto}?`, 'Si quieres solo', [
  { text: 'Cancelar', style: 'cancel' },
  { text: 'Aceptar', onPress: () => { setFondo(propuesto) } },
]);
```

El estado solo se modifica en el `onPress` de «Aceptar». Si se cancela, no se ejecuta nada y el fondo se mantiene. `propuesto` es una constante local de la función y no un estado, porque solo se usa dentro del diálogo y no tiene que verse en pantalla hasta que se acepta. Ruta: `src/app/practica12.tsx`.

**Captura:** _pendiente_ <!-- <img src="capturas/practica12.jpg" alt="Práctica 12" width="250"> -->

**Problemas encontrados:**

- Al principio `fondo` era una constante normal y `setFondo` una función vacía escrita a mano. Así el fondo no podía cambiar, porque React solo vuelve a pintar la pantalla cuando cambia un estado. Se ha sustituido por `useState`.
- El color propuesto se calculaba al renderizar el componente. Al cancelar no hay nuevo renderizado, así que la siguiente vez se proponía el mismo color. Se ha movido el cálculo dentro de `cambiarFondo`.
- `Alert.alert` con botones no funciona en la versión web, así que se prueba en el emulador de Android.

**Estado:** ✅ Completada

## Prácticas 13 a 15

| Práctica | Estado |
| --- | --- |
| 13. Introducir el color | ⏳ Pendiente (solo plantilla) |
| 14. Borde activado por Switch | ⏳ Pendiente (solo plantilla) |
| 15. Completar el formulario | ⏳ Pendiente (solo plantilla) |

---

## Aviso sobre la redacción de este README

Las prácticas las he hecho yo: el código, las decisiones y las pruebas en el emulador. Para ser más eficiente, este README lo ha ido redactando en paralelo un asistente de IA (Claude, mediante Claude Code) a partir de mi código y mis capturas. Después he revisado su contenido para comprobar que describe correctamente lo que hice.

En las prácticas 8 y 9 me quedé atascado y el asistente generó un código de referencia. Lo he estudiado en profundidad y probado en mi dispositivo.
