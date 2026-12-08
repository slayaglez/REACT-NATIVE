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

**Captura:**

<img src="capturas/practica9_1.jpg" alt="Práctica 9.1" width="250">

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

**Captura:**

<img src="capturas/practica10.jpg" alt="Práctica 10" width="250">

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

**Captura:** el resultado visual es idéntico al de la práctica 10 (solo cambia la organización interna del código), así que no se repite la captura.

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

**Captura:**

<img src="capturas/practica12.jpg" alt="Práctica 12" width="250">

**Problemas encontrados:**

- Al principio `fondo` era una constante normal y `setFondo` una función vacía escrita a mano. Así el fondo no podía cambiar, porque React solo vuelve a pintar la pantalla cuando cambia un estado. Se ha sustituido por `useState`.
- El color propuesto se calculaba al renderizar el componente. Al cancelar no hay nuevo renderizado, así que la siguiente vez se proponía el mismo color. Se ha movido el cálculo dentro de `cambiarFondo`.
- `Alert.alert` con botones no funciona en la versión web, así que se prueba en el emulador de Android.

**Estado:** ✅ Completada

## Práctica 13. Introducir el color

**Procedimiento:** como `Alert.prompt()` no funciona igual en Android e iOS, el color se pide con un diálogo propio hecho con `Modal`. La pantalla `src/screens/Practica13.tsx` usa tres estados:

- `fondo`: color de fondo aplicado al contenedor (`style={[styles.contenedor, { backgroundColor: fondo }]}`), como en la práctica 12.
- `visible`: controla si el `Modal` se muestra. El botón «Cambiar color» solo lo abre con `setVisible(true)`.
- `colorEscrito`: valor del `TextInput` del diálogo (campo controlado).

```tsx
<Modal visible={visible} transparent animationType="fade" onRequestClose={() => setVisible(false)}>
  <View style={{ flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#0008' }}>
    <View style={{ padding: 20, backgroundColor: 'white', borderRadius: 12, gap: 10 }}>
      <TextInput value={colorEscrito} onChangeText={setColorEscrito} placeholder="Color CSS" />
      <Button title="Cancelar" onPress={() => setVisible(false)} />
      <Button title="Aceptar" onPress={() => { cambiarFondo(); setVisible(false); }} />
    </View>
  </View>
</Modal>
```

Con `transparent`, el `View` exterior (`#0008`, negro semitransparente) oscurece la pantalla de detrás. `onRequestClose` cierra el diálogo con el botón «atrás» de Android.

**Validación:** al aceptar, `cambiarFondo()` normaliza el texto (`trim().toLowerCase()`, así « Red » vale como `red`) y lo compara con una lista de colores permitidos declarada fuera del componente:

```ts
if (!colores.includes(color)) {
  Alert.alert(`${color} no es un color válido`, ...);
} else {
  setFondo(color);
}
```

Si el color no está en la lista, se avisa con una alerta y el fondo no cambia. **Cancelar** solo cierra el diálogo. Ruta: `src/app/practica13.tsx`.

**Captura:**

<img src="capturas/practica13.jpg" alt="Práctica 13" width="250">

**Problemas encontrados:**

- El diálogo no se abría nunca: `visible` empezaba en `false` y faltaba el botón que lo pone a `true`.
- El estado `fondo` no se aplicaba al contenedor, que tenía un fondo blanco fijo en el `StyleSheet`.
- «Aceptar» hacía `setFondo(colorEscrito)` directamente, sin validar. Además, `colores.includes(color)` estaba suelto y su resultado no se usaba. Ahora «Aceptar» llama a `cambiarFondo()`, que decide con un `if`.
- Se había copiado de la práctica 12 una segunda confirmación con `Alert`, innecesaria porque el `Modal` ya es el diálogo de confirmación. Se ha dejado solo la alerta de error.

**Estado:** ✅ Completada

## Práctica 14. Borde activado por Switch

**Procedimiento:** la pantalla `src/screens/Practica14.tsx` guarda un estado booleano, `const [activo, setActivo] = useState(false)`, conectado a un `Switch` controlado:

```tsx
<Switch value={activo} onValueChange={setActivo} thumbColor={activo ? 'orange' : 'brown'} />
```

`onValueChange` recibe el nuevo valor (`true` o `false`), así que se le pasa directamente el *setter*. El indicador es marrón cuando está desactivado y naranja cuando está activado. El borde se aplica con un estilo condicional dentro del array de estilos del contenedor, que ocupa toda la pantalla (`flex: 1`):

```tsx
<View style={[styles.contenedor, activo && styles.contenedorRojo]}>
```

Cuando `activo` es `false`, la expresión vale `false` y React Native la ignora. `contenedorRojo` solo contiene lo que añade (`borderColor: 'red'` y `borderWidth: 8`). Ruta: `src/app/practica14.tsx`.

**Captura:**

<img src="capturas/practica14.jpg" alt="Práctica 14" width="250">

**Problemas encontrados:**

- El `borderWidth` estaba en el estilo base, así que con el interruptor apagado se veía un borde negro (el color por defecto). Se ha movido al estilo condicional.
- Había una constante `activo` fuera del componente que no se usaba, porque el estado con el mismo nombre la tapaba. Se ha eliminado.

**Estado:** ✅ Completada

## Práctica 15. Completar el formulario

**Procedimiento:** la pantalla `src/screens/Practica15.tsx` guarda los cuatro campos del formulario en **un único estado** con forma de objeto:

```tsx
type FichaPersona = { nombre: string; edad: string; casado: boolean; jubilado: boolean };
const [datos, setDatos] = useState<FichaPersona>({ nombre: '', edad: '', casado: false, jubilado: false });
```

La edad se guarda como texto porque `TextInput` siempre devuelve texto. Si se convirtiera a número en cada tecla, el campo no se podría dejar vacío. Solo se convierte con `Number()` al validar.

Todos los controles se actualizan con una sola función genérica:

```tsx
function cambiarCampo<arg extends keyof FichaPersona>(campo: arg, valor: FichaPersona[arg]) {
  setDatos(actual => ({ ...actual, [campo]: valor }));
}
```

- `{ ...actual, [campo]: valor }` copia el objeto con *spread* y sobrescribe solo la propiedad cuyo nombre está en `campo`. Sin el *spread* se perderían los otros tres campos.
- `keyof FichaPersona` limita `campo` a `'nombre' | 'edad' | 'casado' | 'jubilado'`, y `FichaPersona[arg]` obliga a que el valor tenga el tipo de ese campo (por ejemplo, `boolean` para `casado`).

El formulario tiene dos `TextInput` (nombre, y edad con `keyboardType="numeric"`) y dos `Switch` (casado, el campo que había que incorporar, y jubilado), cada uno en una fila con el estilo `fila` (`flexDirection: 'row'`, `justifyContent: 'space-between'`).

El botón «Enviar» llama a `enviar()`, que valida con *returns* tempranos y muestra el resultado con `Alert.alert`:

- Si el nombre está vacío (`trim() === ''`) → alerta de error.
- Si la edad está vacía, no es un número (`isNaN`) o es negativa → alerta de error. Hay que comprobar el vacío aparte porque `Number('')` vale `0`, no `NaN`.
- Si todo es correcto → resumen con los cuatro campos. Los booleanos se convierten en texto con el operador ternario (`datos.casado ? 'casado' : 'solo'`).

Ruta: `src/app/practica15.tsx`.

**Captura:**

<img src="capturas/practica15.jpg" alt="Práctica 15" width="250">

**Problemas encontrados:**

- Los `TextInput` no se veían. Dentro de una fila, un `TextInput` vacío no tiene ancho propio, y en Android tampoco tiene borde ni fondo por defecto. Se les ha añadido el estilo `input` con `flex: 1` (ocupa el espacio libre de la fila) y un borde.

**Estado:** ✅ Completada

## Práctica 16. Lista de productos

**Procedimiento:** la pantalla `src/screens/Practica16.tsx` declara fuera del componente, porque no cambian, el tipo y los datos:

```ts
type Producto = { id: string; nombre: string; precio: number; stock: number };
const productos: Producto[] = [ { id: '1', nombre: 'Leche', precio: 1.2, stock: 30 }, /* ... 6 productos */ ];
```

Se muestran con una `FlatList` adaptada del ejemplo de personas del enunciado:

```tsx
<FlatList
  data={productos}
  keyExtractor={item => item.id}
  renderItem={({ item, index }) => (
    <View style={{ padding: 12, backgroundColor: index % 2 ? '#eee' : '#fff', flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text>{item.nombre}</Text>
      <Text>{item.precio.toFixed(2)} €</Text>
      <Text>{item.stock}</Text>
    </View>
  )}
  ListHeaderComponent={<Text style={styles.cabecera}>...</Text>}
/>
```

- Cada fila muestra **nombre, precio** (con dos decimales gracias a `toFixed(2)`) **y stock**, repartidos en horizontal con `flexDirection: 'row'` y `justifyContent: 'space-between'`.
- **Fondo alternado:** `renderItem` recibe también el `index` de cada elemento. `index % 2` vale `0` en las posiciones pares (cuenta como falso, fondo blanco) y `1` en las impares (fondo gris).
- **Sin separador:** no se usa `ItemSeparatorComponent`; el alternado de colores ya distingue las filas.
- **Cabecera:** `ListHeaderComponent` pinta un `Text` encima de la lista que hace scroll con ella, con el estilo `cabecera` (`fontSize: 24`, `fontWeight: 'bold'`, `textAlign: 'center'`).

Ruta: `src/app/practica16.tsx`.

**Captura:**

<img src="capturas/practica16.jpg" alt="Práctica 16" width="250">

**Problemas encontrados:**

- La primera versión solo mostraba el nombre. Se han añadido el precio y el stock en la misma fila.

**Estado:** ✅ Completada

## Práctica 17. Tarjetas para calcular el IMC

**Procedimiento:** la práctica se divide en un componente padre (la pantalla) y un componente hijo (la tarjeta), cada uno con su propia responsabilidad:

| | Padre: `src/screens/Practica17.tsx` | Hijo: `src/components/CardPersona.tsx` |
| --- | --- | --- |
| Guarda | Un array de identificadores (`useState<number[]>([])`) y un contador `siguiente` | Sus propios campos: `nombre`, `altura` y `peso` (tres `useState`) |
| Hace | Añade y elimina tarjetas | Calcula y muestra el IMC |

**Padre.** El botón «+» llama a `anadir()`, que añade el valor del contador al array con *spread* y lo incrementa. El id sale del contador y no de `ids.length`, porque al borrar tarjetas la longitud podría repetir un id existente. Para eliminar se usa `filter`, que crea un array nuevo sin ese id:

```tsx
setIds(actuales => actuales.filter(x => x !== id));
```

Las tarjetas se pintan con `map` y una **clave estable**, el propio id (no el índice, porque se pueden borrar tarjetas del medio):

```tsx
{ids.map(id => <CardPersona key={id} id={id} onEliminar={eliminar} />)}
```

**Hijo.** Recibe por props `id` y `onEliminar: (id: number) => void`. Tiene tres `TextInput` controlados con sus estados locales (altura y peso con `keyboardType="numeric"`). El IMC no es un estado, porque se **calcula** en cada renderizado a partir de los campos:

```ts
const a = Number(altura.replace(',', '.'));
const p = Number(peso);
const valido = a > 0 && p > 0;
const imc = valido ? p / (a * a) : null;
// <Text>IMC: {imc?.toFixed(1) ?? '-'}</Text>
```

La validación `a > 0 && p > 0` evita dividir entre cero y descarta los campos vacíos o no numéricos (`NaN > 0` es `false`). En el texto, `?.` evita llamar a `toFixed` si `imc` es `null`, y `??` muestra `-` en ese caso.

**Comunicación hijo → padre:** el hijo no puede modificar el estado del padre. El botón «Eliminar» llama a la función que recibe por props con su id, `onPress={() => onEliminar(id)}`, y es el padre quien actualiza su array. Gracias a `key={id}`, al eliminar una tarjeta del medio las demás conservan sus datos. Ruta: `src/app/practica17.tsx`.

**Captura:**

<img src="capturas/practica17.jpg" alt="Práctica 17" width="250">

**Problemas encontrados:**

- El cálculo del IMC usaba `altura` y `peso` antes de declararlos como estados del componente.
- Los `TextInput` vacíos no se distinguían: el borde `#ddd` y el placeholder gris claro de Android apenas se veían sobre el fondo blanco. Se ha oscurecido el borde y se han fijado `color` y `placeholderTextColor`.
- Después de corregir el código, el móvil seguía mostrando la tarjeta antigua porque Fast Refresh no aplicaba los cambios. Se ha solucionado recargando la app (`r` en la terminal de Expo).
- El IMC se quedaba en `-` al escribir la altura con coma (`1,75`), que es lo habitual con el teclado en español: `Number('1,75')` devuelve `NaN`. Se ha normalizado con `replace(',', '.')` antes de convertir.

**Estado:** ✅ Completada

## Práctica 18. Diario de emociones

**Procedimiento:** la pantalla `src/screens/Practica18.tsx` tiene un `TextInput` controlado, un botón «Añadir» y una `FlatList` con las entradas. Cada entrada sigue el tipo:

```ts
type Entrada = { id: string; texto: string; fecha: string };
```

y se guarda en el estado `useState<Entrada[]>([])`. La función `agregar` ignora los textos vacíos (`texto.trim() == ''`), crea la fecha **en el momento de pulsar** (`new Date()`, con `toLocaleDateString()` y `toLocaleTimeString()`, que incluye los segundos), usa `Date.now()` como identificador y añade la entrada sin modificar el array anterior:

```ts
setEntradas(actuales => [nueva, ...actuales]);
```

El operador *spread* crea un array nuevo con la entrada nueva delante. Si se usara `push`, el array sería el mismo y React no volvería a pintar la lista.

El icono se decide al pintar cada fila con dos funciones, `asignaIcono` y `asignaColor`: si el texto incluye `:-)` muestra `happy-outline` en verde, si incluye `:-(` muestra `sad-outline` en rojo y, en otro caso, `help-circle-outline` en gris. Los iconos son de `Ionicons` (`@expo/vector-icons`). Ruta: `src/app/practica18.tsx`.

**Captura:**

<img src="capturas/practica18.jpg" alt="Práctica 18" width="250">

**Problemas encontrados:**

- `@expo/vector-icons` no estaba instalado. Se ha añadido con `npx expo install @expo/vector-icons`.
- La fecha se calculaba fuera de la función del botón, así que todas las entradas habrían tenido la misma hora. Se ha movido dentro de `agregar`.
- La primera versión usaba `[].push(nueva)`, que devuelve un número (la longitud) y además partía de un array vacío. Se ha sustituido por el *spread*.
- En `renderItem` se mostraba `texto` (lo escrito en el campo) en lugar de `item.texto` (lo guardado en cada entrada).
- Al devolver el icono y el color en un mismo objeto, TypeScript convertía el nombre del icono en un `string` genérico y `name` no lo aceptaba. Se ha resuelto con dos funciones que devuelven textos fijos.

**Estado:** ✅ Completada

## Práctica 19. Insertar emoticonos en el texto

**Procedimiento:** la pantalla `src/screens/Practica19.tsx` muestra una fila de iconos (`flexDirection: 'row'`) encima de un `TextInput` controlado por el estado `texto`. Cada icono de `Ionicons` va dentro de un `TouchableOpacity`, porque un icono por sí solo no es pulsable. Al pulsar, se añade la secuencia al final del texto partiendo del valor actual:

```ts
setTexto(actual => actual + ':-) ');
```

- `happy-outline` (verde) añade `:-)`.
- `sad-outline` (rojo) añade `:-(`.

Ruta: `src/app/practica19.tsx`.

**Captura:**

<img src="capturas/practica19.jpg" alt="Práctica 19" width="250">

**Problemas encontrados:**

- `onPress={() => agregarHappy}` devolvía la función sin llamarla, y al pulsar no pasaba nada. Se ha cambiado a `() => agregarHappy()`.
- La primera versión usaba `setTexto(':-)')`, que borraba lo escrito. Se ha cambiado a la forma `actual => actual + ...`.
- Se había copiado de la práctica 18 la comprobación de texto vacío, que impedía insertar un emoticono en un campo vacío. Se ha eliminado.
- La fila de iconos tenía `flex: 1` y ocupaba media pantalla.

**Estado:** ✅ Completada

## Práctica 20. Primer Stack

**Procedimiento:** el ejercicio usa **Expo Router**, donde cada archivo de `src/app/` es una ruta. Las pantallas están en su propia carpeta para no tocar el índice general:

```text
src/app/
├── _layout.tsx          ← Stack raíz; oculta su cabecera en stack/p20 para que no haya dos
├── practica20.tsx       ← el índice enlaza aquí y redirige con <Redirect href="/stack/p20" />
└── stack/p20/
    ├── _layout.tsx      ← Stack propio: «Inicio» (index) y «Detalle» (detalle)
    ├── index.tsx        → src/screens/p20/HomeScreen.tsx
    └── detalle.tsx      → src/screens/p20/DetalleScreen.tsx
```

El `_layout.tsx` de la carpeta define el navegador que comparten sus pantallas: un `Stack`, es decir, una **pila**. Al navegar se apila una pantalla encima y al volver se quita. Los títulos de la cabecera se configuran con `<Stack.Screen name="..." options={{ title: '...' }} />`.

- **`HomeScreen`** tiene el botón «Ir a detalle», que apila la segunda pantalla con `router.push('/stack/p20/detalle')`, y un botón «Volver» con `router.back()` que regresa al índice de prácticas.
- **`DetalleScreen`** muestra un texto con un estilo de «portada de cómic» (texto dorado con `textShadow*`, fondo rojo y girado con `transform: [{ rotate: '-6deg' }]`) y un botón «Volver» con `router.back()`, que quita la pantalla de la pila.

Además del botón, se puede volver con la flecha de la cabecera y con el botón «atrás» de Android. `src/app/index.tsx` sigue siendo el índice general.

**Captura:**

<img src="capturas/practica20.jpg" alt="Práctica 20" width="250">

**Problemas encontrados:**

- Si el `_layout.tsx` raíz y el de `stack/p20` muestran los dos su cabecera, aparecen dos barras de título. Se ha ocultado la del Stack raíz para esta ruta con `options={{ headerShown: false }}`.

**Estado:** ✅ Completada

## Práctica 21. Stack con tres pantallas

**Procedimiento:** misma organización que la práctica 20, en su propia carpeta `src/app/stack/p21/`: un `_layout.tsx` con un `Stack` de tres pantallas (títulos «Primera», «Segunda» y «Tercera») y las rutas `index.tsx`, `segunda.tsx` y `tercera.tsx`, que reexportan `PrimeraScreen`, `SegundaScreen` y `TerceraScreen` de `src/screens/p21/`. `src/app/practica21.tsx` redirige a `/stack/p21`, y el Stack raíz oculta su cabecera en esa ruta. La práctica 20 se conserva intacta.

- **`PrimeraScreen`:** un botón va a la segunda (`router.push('/stack/p21/segunda')`) y otro va a la tercera **enviando un parámetro**:

  ```tsx
  router.push({ pathname: '/stack/p21/tercera', params: { userName: 'Cbas' } });
  ```

- **`SegundaScreen`:** un texto con el estilo «épico» de la práctica 20, un botón que va a la tercera **sin** parámetro y otro para volver con `router.back()`.
- **`TerceraScreen`:** recibe el parámetro con el hook `useLocalSearchParams` y lo muestra:

  ```tsx
  const { userName } = useLocalSearchParams<{ userName?: string }>();
  // <Text>Bienvenido, {userName ?? 'desconocido'}</Text>
  ```

  `userName` es opcional (`?`) porque se puede llegar a la tercera desde la segunda sin enviarlo. En ese caso el operador `??` muestra «desconocido». Los parámetros de ruta siempre llegan como texto.

Desde cualquier pantalla se puede volver con el botón, con la flecha de la cabecera o con el botón «atrás» de Android. Ruta: `src/app/practica21.tsx`.

**Capturas** (primera, segunda y tercera pantalla):

<img src="capturas/practica21_1.jpg" alt="Práctica 21, primera pantalla" width="250"> <img src="capturas/practica21_2.jpg" alt="Práctica 21, segunda pantalla" width="250"> <img src="capturas/practica21_3.jpg" alt="Práctica 21, tercera pantalla" width="250">

**Problemas encontrados:**

- `useLocalSearchParams` estaba fuera del componente, así que la tercera pantalla no se mostraba. Los hooks solo se pueden llamar dentro del cuerpo de un componente (o de otro hook): fuera se ejecutan una sola vez al cargar el archivo y React no sabe a qué componente pertenecen. Se ha movido dentro de `TerceraScreen`.

**Estado:** ✅ Completada

## Práctica 22. Personalizar la cabecera

**Procedimiento:** misma organización que las prácticas 20 y 21, en `src/app/stack/p22/`, con dos pantallas (`PrimeraScreen` y `SegundaScreen`, en `src/screens/p22/`). `src/app/practica22.tsx` redirige a `/stack/p22`. La primera pantalla abre la segunda con `router.push('/stack/p22/segunda')`, y la segunda tiene un botón «Volver» con `router.back()`.

La práctica se resuelve en `src/app/stack/p22/_layout.tsx`, con las `options` de cada `Stack.Screen`:

```tsx
<Stack.Screen name="index" options={{
  title: 'CBAS',                                  // mi nombre como título
  headerTitleAlign: 'center',                     // título centrado
  headerStyle: { backgroundColor: 'crimson' },    // fondo de la cabecera
  headerTintColor: '#fff',                        // título (y flecha) en blanco
  headerBackVisible: false,                       // oculta el botón visual de regreso
}} />
```

La segunda pantalla usa las mismas opciones con otro título («Protagonista») y otro color de fondo (`purple`), para que se note el cambio de pantalla en la cabecera. Su texto reutiliza el estilo «épico» de la práctica 20, con fondo azul marino.

**Comparación con los gestos de Android:** `headerBackVisible: false` solo oculta la **flecha de la cabecera**. No bloquea la navegación: desde la segunda pantalla se puede seguir volviendo con el botón «atrás» del sistema o con el gesto de deslizar desde el borde. Para impedir de verdad la vuelta harían falta otras opciones (por ejemplo, `gestureEnabled: false` y controlar el botón «atrás»), que no pide esta práctica. Ruta: `src/app/practica22.tsx`.

**Captura:**

<img src="capturas/practica22.jpg" alt="Práctica 22" width="250">

**Problemas encontrados:** —

**Estado:** ✅ Completada

## Práctica 28. Aplicación Pokémon

**Procedimiento:** la aplicación consulta [PokeAPI](https://pokeapi.co/) con `fetch` (sin Axios) y se organiza en capas:

```text
src/
├── api/pokemon.ts               ← funciones HTTP y tipos
├── components/PokemonCard.tsx   ← tarjeta reutilizable de la lista
├── screens/p28/
│   ├── ListaScreen.tsx
│   └── DetalleScreen.tsx
└── app/
    ├── practica28.tsx           ← redirige a /pokemon/p28
    └── pokemon/p28/
        ├── _layout.tsx          ← Stack: «Pokédex» y «Detalle»
        ├── index.tsx            → ListaScreen
        └── [nombre].tsx         → DetalleScreen (ruta dinámica)
```

**Capa de API (`src/api/pokemon.ts`).** Las pantallas no conocen las URL ni `fetch`; solo llaman a estas funciones:

```ts
export async function listarPokemon(limite = 50): Promise<PokemonResumen[]> {
  const respuesta = await fetch(`${BASE}/pokemon?limit=${limite}`);
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status} al cargar la lista`);
  const datos = await respuesta.json();
  return datos.results;
}
```

`fetch` solo falla por sí mismo si no hay conexión. Si el servidor responde con un error (por ejemplo, un 404), hay que comprobar `respuesta.ok` y lanzar el error a mano. `obtenerPokemon(nombre)` sigue el mismo patrón con `/pokemon/{nombre}` y devuelve el JSON completo, tipado con `PokemonDetalle` (solo los campos que se usan: `id`, `name`, `height`, `weight`, `types` y `sprites`).

**Lista (`ListaScreen`).** Tres estados representan los tres momentos de la petición: `pokemons` (datos), `cargando` (empieza en `true`) y `error` (`string | null`). La carga se hace en un `useEffect` con dependencias vacías, que se ejecuta una sola vez después del primer renderizado:

```tsx
useEffect(() => {
  listarPokemon()
    .then(lista => setPokemons(lista))
    .catch(e => setError(String(e)))
    .finally(() => setCargando(false));
}, []);
```

Si la petición se hiciera directamente en el cuerpo del componente, cada `setPokemons` provocaría un nuevo renderizado y otra petición, en un bucle infinito. La función de `useEffect` no puede ser `async`, por eso se usan `.then` / `.catch` / `.finally`. Con *returns* tempranos se muestra un `ActivityIndicator` mientras carga, un mensaje de **error de conexión** o «No hay resultados» si la lista llega vacía. Si todo va bien, se muestra una `FlatList` de `PokemonCard`.

**Imágenes de la lista.** El listado de PokeAPI solo devuelve `name` y `url`. Pedir el detalle de cada Pokémon para sacar su imagen supondría 51 peticiones (el problema N+1). Como el id viene al final de la `url` y las imágenes oficiales siguen el patrón `/{id}.png`, la función `imagenDe` construye la misma URL que devolvería `sprites.front_default`:

```ts
const id = url.split('/').filter(Boolean).pop();   // '.../pokemon/25/' → '25'
return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
```

**Tarjeta (`PokemonCard`).** Recibe `nombre`, `imagen` y `onPress`. La tarjeta no sabe a dónde navegar: es el padre quien decide, igual que `onEliminar` en la práctica 17. Muestra la imagen (60 × 60; una imagen remota sin tamaño no se ve) y el nombre con `textTransform: 'capitalize'`.

**Ruta dinámica y detalle.** Al pulsar una tarjeta se navega con `router.push(`/pokemon/p28/${item.name}`)`. Los corchetes de `[nombre].tsx` indican que ese segmento de la URL es una variable, así que un único archivo sirve para todos los Pokémon. `DetalleScreen` lo lee con `useLocalSearchParams<{ nombre: string }>()` y repite el patrón de tres estados, esta vez con `[nombre]` como dependencia del `useEffect`. El `if (pokemon === null)` hace además de *type guard*: después de él, TypeScript sabe que `pokemon` no es `null`. Se muestran la imagen (solo si `sprites.front_default` existe), el número y el nombre, la altura y el peso (la API los da en decímetros y hectogramos, por eso se dividen entre 10) y los tipos con `types.map(t => t.type.name).join(', ')`. Ruta: `src/app/practica28.tsx`.

**Capturas** (progresión del desarrollo):

1. Primera versión de la lista: solo los nombres, para comprobar que la petición y el `useEffect` funcionan.
2. Lista final con `PokemonCard`: imagen construida con `imagenDe` y nombre con `textTransform: 'capitalize'`.
3. Pantalla de detalle de Venusaur, abierta con la ruta dinámica `/pokemon/p28/venusaur`: número, altura, peso y sus dos tipos.

<img src="capturas/practica28_1.jpg" alt="Práctica 28, lista solo con nombres" width="250"> <img src="capturas/practica28_2.jpg" alt="Práctica 28, lista con tarjetas" width="250"> <img src="capturas/practica28_3.jpg" alt="Práctica 28, detalle" width="250">

**Problemas encontrados:**

- En `obtenerPokemon` se escribió `nombre.toLocaleLowerCase` sin paréntesis. En lugar de llamar a la función, se concatenaba la propia función convertida en texto y la URL daba 404. TypeScript no lo detecta porque sumar un texto y una función es válido.

**Estado:** ✅ Completada

## Práctica 29. Localización del dispositivo

**Procedimiento:** se ha instalado `expo-location` con `npx expo install expo-location` y se ha importado como módulo (`import * as Location from 'expo-location'`). La pantalla `src/screens/Practica29.tsx` tiene dos botones y un estado `mensaje` que se muestra en un `Text`:

- **Pedir permiso** → `preguntar()`, que llama a `Location.requestForegroundPermissionsAsync()`. Si el `status` es `'granted'`, muestra «Permiso concedido» y devuelve `true`; si no, muestra un aviso y devuelve `false`. Basta con el permiso en primer plano.
- **Obtener ubicación** → `doxear()`, que primero se asegura de que hay permiso y, si no lo hay, se detiene:

  ```ts
  if (!(await preguntar())) return;
  ```

  Después obtiene la posición dentro de un `try/catch` y muestra la latitud y la longitud:

  ```ts
  const posicion = await Location.getCurrentPositionAsync({});
  setMensaje(`Latitud: ${posicion.coords.latitude}, Longitud: ${posicion.coords.longitude}`);
  ```

  Si el dispositivo no puede obtener la posición, el `catch` muestra el error.

Se distinguen dos casos: **rechazar el permiso no es una excepción** (la promesa se resuelve con `status: 'denied'` y se comprueba con un `if`), mientras que **no poder obtener la posición sí lanza una excepción** (por eso el `try/catch` está en `doxear`). Se ha probado en un móvil Android físico con su ubicación real (en la captura se han tapado las coordenadas). Ruta: `src/app/practica29.tsx`.

**Captura:**

<img src="capturas/practica29.jpg" alt="Práctica 29" width="250">

**Problemas encontrados:**

- El componente estaba declarado como `async`. Un componente así devuelve una promesa en lugar de JSX y la pantalla no se puede pintar. Solo las funciones internas deben ser `async`.
- El permiso se guardaba en constantes (`const permiso`), una fuera y otra dentro del `try`. La de dentro desaparecía al salir del bloque y la de fuera siempre valía `null`. Se ha sustituido por el valor que devuelve `preguntar()`.
- `if (!preguntar())` no funcionaba: sin `await`, una función `async` devuelve una promesa, que siempre cuenta como verdadera. Además, `preguntar` no devolvía nada cuando sí había permiso.
- En el *template string* se había escrito `$( )` en lugar de `${ }`, y se mostraba `altitude` (altura) en lugar de `longitude`.

**Estado:** ✅ Completada

## Práctica 30. Historial de ubicaciones

**Procedimiento:** la pantalla `src/screens/Practica30.tsx` amplía la práctica 29, que se conserva intacta. Se ha instalado AsyncStorage con `npx expo install @react-native-async-storage/async-storage`. Cada posición sigue el tipo:

```ts
type Posicion = { lat: number, lon: number, time: number }
```

donde `time` es el `timestamp` que devuelve `getCurrentPositionAsync`.

**Guardar.** En `doxear()`, después de obtener la posición (y de pedir el permiso si hace falta, como en la 29), se lee el historial anterior, se añade la nueva posición al final y se guarda de nuevo, sin sustituir lo que había:

```ts
const texto = await AsyncStorage.getItem('historial');
const anteriores: Posicion[] = texto ? JSON.parse(texto) : [];
const nuevo = [...anteriores, pos];
await AsyncStorage.setItem('historial', JSON.stringify(nuevo));
setMensaje(`Guardada: ${pos.lat}, ${pos.lon}`);
```

AsyncStorage solo guarda texto, así que el array se convierte con `JSON.stringify` al guardar y con `JSON.parse` al leer. La primera vez `getItem` devuelve `null` y se parte de un array vacío.

**Comprobación:** se han guardado varias posiciones, se ha cerrado la aplicación por completo y, al volver a abrirla y pulsar «Historial», todas seguían apareciendo.

**Consultar.** El botón «Historial» llama a `verHistorial()`, que lee la clave `historial` y la pasa al estado `historial` (`useState<Posicion[]>([])`). Una `FlatList` pinta cada posición usando la función `describir`, que da formato a la latitud y la longitud (`toFixed(5)`) y a la fecha (`new Date(pos.time).toLocaleString('es-ES')`). Ruta: `src/app/practica30.tsx`.

**Captura:**

<img src="capturas/practica30.jpg" alt="Práctica 30" width="250">

**Problemas encontrados:**

- Al escribir `timestamp`, el autocompletado del IDE añadió un import de un archivo interno de `react-native-reanimated` que no se usaba. Se ha eliminado.
- Se usaba `time` como clave de la `FlatList`, pero al pedir la ubicación dos veces seguidas Android devuelve la misma lectura con el mismo `timestamp`, y las claves se repetían. `timestamp` es la hora en que se calculó la posición, no la de la pulsación. Se ha usado el índice como clave (`keyExtractor={(pos, i) => i.toString()}`), que aquí es seguro porque el historial solo crece por el final y nunca se borra ni se reordena.

**Estado:** ✅ Completada

## Práctica 32. Guardar personas

**Procedimiento:** se ha instalado SQLite con `npx expo install expo-sqlite`. Como pide el enunciado, el acceso a datos está separado de la pantalla, en `src/db/personas.ts`:

```ts
export async function abrirDb() {
  const db = await SQLite.openDatabaseAsync('dossier.db');
  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS personas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL
    );
  `);
  return db;
}

export async function guardarPersona(nombre: string) {
  const db = await abrirDb();
  const resultado = await db.runAsync('INSERT INTO personas (nombre) VALUES (?)', nombre);
  return resultado.lastInsertRowId;
}
```

- `openDatabaseAsync` abre el archivo `dossier.db`, o lo crea la primera vez.
- `execAsync` se usa solo para SQL fijo de preparación. `CREATE TABLE IF NOT EXISTS` crea la tabla la primera vez y no hace nada las siguientes, así que **no se duplica al volver a entrar en la pantalla**.
- El `id` lo asigna SQLite (`AUTOINCREMENT`), y `runAsync` devuelve en `lastInsertRowId` el id del registro insertado.
- El nombre se pasa como **parámetro** (`?`) y no concatenado en la cadena SQL. Así SQLite lo trata siempre como un dato y se evita la **inyección SQL** (un nombre como `x'); DROP TABLE personas; --` no se ejecutaría como código).

La pantalla `src/screens/Practica32.tsx` tiene un `TextInput` controlado por el estado `nombre`, un botón «Guardar» y un `Text` con el estado `mensaje`. La función `guardar` es `async`: ignora los nombres vacíos, llama a `guardarPersona(nombre.trim())` dentro de un `try/catch` y muestra el id asignado (o el error), y después vacía el campo. Ruta: `src/app/practica32.tsx`.

**Captura:**

<img src="capturas/practica32.jpg" alt="Práctica 32" width="250">

**Problemas encontrados:**

- Al pulsar «Guardar» no pasaba nada: el `TextInput` no tenía `value` ni `onChangeText`, así que el estado `nombre` se quedaba en `''` y `guardar` salía en la comprobación de nombre vacío.

**Estado:** ✅ Completada

## Práctica 33. Recuperar personas

**Procedimiento:** amplía la práctica 32 en una pantalla nueva, `src/screens/Practica33.tsx`, para que las dos sigan accesibles desde el índice. Las dos comparten `src/db/personas.ts`, al que se ha añadido una función de consulta:

```ts
export async function listarPersonas(): Promise<Persona[]> {
  const db = await abrirDb();
  const personas = await db.getAllAsync<Persona>('SELECT * FROM personas');
  return personas;
}
```

`getAllAsync` devuelve un array con todas las filas de la consulta, y `<Persona>` indica a TypeScript la forma de cada fila (`{ id, nombre }`).

En la pantalla, el estado `personas` (`useState<Persona[]>([])`) guarda el resultado. La **función de actualización** que pide el enunciado vuelve a consultar la tabla y actualiza el estado:

```tsx
async function actualizar() {
  setPersonas(await listarPersonas());
}
```

Se llama en dos momentos:

- **Al abrir la pantalla**, con `useEffect(() => { actualizar(); }, [])`, para mostrar las personas ya guardadas (incluidas las de la práctica 32, porque es la misma tabla).
- **Después de guardar**, al final de `guardar()`, para que la persona nueva aparezca al momento. La base de datos y el estado de React son independientes: insertar en SQLite no actualiza el estado por sí solo.

Los registros se muestran en una `FlatList` con el identificador de la base de datos como clave, `keyExtractor={p => p.id.toString()}`. Es la clave primaria, así que nunca se repite. Ruta: `src/app/practica33.tsx`.

**Captura:**

<img src="capturas/practica33.jpg" alt="Práctica 33" width="250">

**Problemas encontrados:**

- En `keyExtractor` se usaba el array completo (`personas`) en lugar del elemento que recibe la función (`p`). `keyExtractor`, igual que `renderItem`, se llama una vez por cada elemento.

**Estado:** ✅ Completada

## Práctica 34. Tienda de productos

> **Nota:** el código de esta práctica lo generó el asistente de IA, a petición mía, para ver una implementación completa y funcional. Lo he probado en el móvil y aquí explico cómo funciona (ver el aviso final).

**Procedimiento:** la tienda tiene **pestañas** (`Tabs` de Expo Router) en `src/app/tienda/p34/`. `src/app/practica34.tsx` redirige a `/tienda/p34`.

```text
src/
├── db/tienda.ts                 ← tabla productos y funciones de acceso a datos
├── screens/p34/
│   ├── AltaScreen.tsx           ← pestaña «Alta»
│   └── ConsultaScreen.tsx       ← pestaña «Consulta»
└── app/tienda/p34/
    ├── _layout.tsx              ← <Tabs> con dos Tabs.Screen e iconos de Ionicons
    ├── index.tsx                → AltaScreen
    └── lista.tsx                → ConsultaScreen
```

El `_layout.tsx` funciona igual que los de Stack de las prácticas 20 a 22, pero con `<Tabs>`: cada `Tabs.Screen` es una pestaña de la barra inferior, y su icono se define con `tabBarIcon`.

**Base de datos (`src/db/tienda.ts`).** Usa la misma `dossier.db` que las personas, pero en otra tabla, la del enunciado:

```sql
CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  precio REAL NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  descontinuado INTEGER NOT NULL DEFAULT 0
);
```

SQLite no tiene booleanos, así que `descontinuado` se guarda como `0`/`1` (`descontinuado ? 1 : 0`). `guardarProducto` hace un `INSERT` con cuatro parámetros `?`.

`buscarProductos(filtros)` construye un **`SELECT` parametrizado** añadiendo una condición por cada filtro relleno:

```ts
let sql = 'SELECT * FROM productos WHERE 1 = 1';
const params: (string | number)[] = [];
if (texto !== '') { sql += ' AND nombre LIKE ?'; params.push(`%${texto}%`); }
if (/* mínimo válido */) { sql += ' AND precio >= ?'; params.push(min); }
if (/* máximo válido */) { sql += ' AND precio <= ?'; params.push(max); }
sql += filtros.ordenarPorNombre ? ' ORDER BY nombre COLLATE NOCASE ASC' : ' ORDER BY id';
return await db.getAllAsync<Producto>(sql, params);
```

- `WHERE 1 = 1` siempre es verdadero y permite encadenar todas las condiciones con `AND`.
- `LIKE '%texto%'` busca la **subcadena**: `%` significa «cualquier cosa». El `%` va en el valor del parámetro, no en el SQL.
- Los **valores** van siempre como parámetros `?`, en el mismo orden en el array `params`. El `ORDER BY` no puede ser un parámetro (los `?` solo sirven para valores), así que se elige entre **dos textos fijos del programa**, nunca a partir de lo que escribe el usuario.
- `COLLATE NOCASE` ordena sin distinguir mayúsculas y minúsculas. Por defecto SQLite compara por el código de cada carácter y todas las mayúsculas irían antes que las minúsculas («Zumo» antes que «agua»). Solo funciona con letras del alfabeto inglés: no ordena bien tildes ni `ñ`.

**Pestaña «Alta».** Es un formulario como el de la práctica 15: nombre, precio y stock en `TextInput` controlados (los números se guardan como texto y se convierten al guardar, admitiendo coma decimal) y un `Switch` para «descontinuado». Valida con *returns* tempranos (nombre no vacío, precio ≥ 0, stock entero ≥ 0), guarda y muestra el id asignado.

**Pestaña «Consulta».** Tiene filtros de nombre, precio mínimo y precio máximo, un `Switch` para ordenar por nombre y una `FlatList` con fondo alternado. **La lista se filtra mientras se escribe**, gracias a dos hooks:

- `useCallback` memoriza la función `buscar` y solo la vuelve a crear cuando cambia algún filtro (`[texto, min, max, ordenar]`).
- `useFocusEffect` (de `expo-router`) ejecuta la búsqueda cada vez que la pestaña **gana el foco** y cada vez que cambia `buscar`. Con un `useEffect(..., [])` no bastaría, porque las pestañas no se desmontan al cambiar de una a otra y los productos recién dados de alta no aparecerían.

Ruta: `src/app/practica34.tsx`.

**Capturas** (pestaña «Alta» tras guardar un producto y pestaña «Consulta» con el orden por nombre activado):

<img src="capturas/practica34_alta.jpg" alt="Práctica 34, alta" width="250"> <img src="capturas/practica34_consulta.jpg" alt="Práctica 34, consulta" width="250">

**Problemas encontrados:**

- El linter avisó de que faltaba `buscar` en las dependencias del efecto. Se ha resuelto convirtiendo `buscar` en un `useCallback` con los filtros como dependencias.
- Aparecen dos cabeceras («Tienda», del Stack raíz, y el título de la pestaña). No afecta al funcionamiento.

**Estado:** ✅ Completada

## Prácticas pendientes

| Práctica | Estado |
| --- | --- |
| 23 a 27 | ⏳ Pendientes |
| 31 | ⏳ Pendiente |
| 35 a 40 | ⏳ Pendientes |

---

## Aviso sobre el uso de IA

En este dossier he contado con la ayuda de un asistente de IA (Claude, mediante Claude Code). Lo detallo para que quede claro qué parte del trabajo es mía.

**Cómo he trabajado.** He probado cada práctica en mi móvil Android, he hecho las capturas y he tomado las decisiones finales. El asistente me ha explicado conceptos, me ha guiado paso a paso y ha revisado mi código señalando los errores. En algunas prácticas también me ha dado plantillas, fragmentos de código o código de referencia.

**Este README** lo ha redactado el asistente a partir de mi código y mis capturas, y yo he revisado que describe correctamente lo que hice. Los apartados "Problemas encontrados" recogen errores reales que cometí durante el desarrollo.

Nótese que no hay código generado por IA, solo referencias, debugging y este README.md, además, **TODO** el código que entrego lo sé explicar, algo que muchos no podrán afirmar (aunque acaben sacando la misma nota).