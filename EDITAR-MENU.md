# 📋 Guía para editar productos y precios de JL Fast Food

## 🗂️ Archivo principal

Todos los productos y precios del menú están en un solo archivo:

```
/home/z/my-project/src/lib/menu-data.ts
```

## ✏️ Cómo editar precios

Abre el archivo `menu-data.ts` y busca el producto que quieres cambiar. Por ejemplo, si quieres cambiar el precio del "Italiano" (Churrasco) de $5.600 a $6.000:

**Antes:**
```typescript
{ name: "Italiano", description: "Palta, tomate y mayonesa", price: 5600 },
```

**Después:**
```typescript
{ name: "Italiano", description: "Palta, tomate y mayonesa", price: 6000 },
```

> **Importante:** NO escribas el signo "$" ni puntos en los números.
> ✅ Correcto: `price: 5500`
> ❌ Incorrecto: `price: "$5.500"` o `price: 5.500`

## ➕ Cómo agregar un producto nuevo

Busca la categoría donde quieres agregarlo y añade una línea en la lista `items`. Por ejemplo, agregar "Churrasco Queso" a la categoría Churrascos:

```typescript
{
  id: "churrascos",
  index: "01",
  title: "Churrascos",
  subtitle: "Carnes a la parrilla con pan amasado",
  accent: "orange",
  image: IMG.churrascoAlt,
  imageAlt: "Churrascos a la parrilla",
  items: [
    { name: "Solo", description: "Carne a la parrilla en pan amasado", price: 3300 },
    { name: "Barros Luco", description: "Carne y queso derretido", price: 4800 },
    { name: "Italiano", description: "Palta, tomate y mayonesa", price: 5600 },
    { name: "Chacarero", description: "Poroto verde, ají y tomate", price: 5600 },
    // 👇 NUEVO PRODUCTO
    { name: "Churrasco Queso", description: "Carne con queso derretido", price: 5200 },
  ],
},
```

### Etiquetas opcionales (tags)

Puedes agregar una etiqueta especial a un producto:

```typescript
{ name: "Italiano", description: "Palta, tomate y mayonesa", price: 5600, tag: "TOP" },
```

Etiquetas disponibles:
- `"TOP"` — Naranja, producto destacado
- `"NUEVO"` — Verde, producto nuevo
- `"PREMIUM"` — Violeta, producto premium
- `"VEGGIE"` — Verde, vegetariano
- `"INCLUIDO"` — Verde, incluido gratis (para agregados de colaciones)

## ➖ Cómo eliminar un producto

Simplemente borra la línea del producto que no quieres, INCLUDING la coma al final. Por ejemplo, borrar "Chacarero":

```typescript
items: [
  { name: "Solo", description: "Carne a la parrilla en pan amasado", price: 3300 },
  { name: "Barros Luco", description: "Carne y queso derretido", price: 4800 },
  { name: "Italiano", description: "Palta, tomate y mayonesa", price: 5600 },
  // ✂️ Borrar esta línea:
  // { name: "Chacarero", description: "Poroto verde, ají y tomate", price: 5600 },
],
```

## 🆕 Cómo agregar una categoría nueva

Copia una categoría existente y modifícala. Por ejemplo, agregar "Bebidas":

```typescript
{
  id: "bebidas",
  index: "08",
  title: "Bebidas",
  subtitle: "Bebidas frías y jugos",
  accent: "orange", // o "violet"
  image: IMG.algunaImagen, // usa una URL de imagen
  imageAlt: "Bebidas frías",
  items: [
    { name: "Coca-Cola 350ml", description: "Bebida cola", price: 1500 },
    { name: "Sprite 350ml", description: "Bebida limón", price: 1500 },
    { name: "Jugo Natural", description: "Naranja o frutilla", price: 2500, tag: "NUEVO" },
  ],
},
```

Después debes agregar la nueva categoría al loop de escenas en el archivo:

```
/home/z/my-project/src/app/page.tsx
```

Busca `SCENE_SCHEDULE` y agrega una entrada:

```typescript
{ kind: "menuBoard", boardIndex: 8, durationMs: 9000 }, // 08 Bebidas
```

> **Nota:** `boardIndex` es la posición de la categoría en `menuBoards` (empezando desde 0). Si la agregas al final, será el último número.

## 🖼️ Cómo cambiar las imágenes

Las imágenes se referencian al inicio del archivo `menu-data.ts`:

```typescript
const IMG = {
  churrascoIt: "https://z-cdn.chatglm.cn/.../foto.jpg",
  // ...
};
```

Para cambiar una imagen:
1. Sube la foto a cualquier servicio (puede ser a `/home/z/my-project/public/`)
2. Reemplaza la URL en el objeto `IMG`

Ejemplo usando una imagen local:

```typescript
const IMG = {
  churrascoIt: "/mi-foto-churrasco.jpg", // ← imagen en /public/mi-foto-churrasco.jpg
  // ...
};
```

## ⏱️ Cómo cambiar el tiempo que dura cada escena

En el archivo `/home/z/my-project/src/app/page.tsx`, busca `SCENE_SCHEDULE` y modifica `durationMs`:

```typescript
{ kind: "menuBoard", boardIndex: 0, durationMs: 10000 }, // 10 segundos
```

- `6000` = 6 segundos (rápido)
- `10000` = 10 segundos (normal)
- `15000` = 15 segundos (lento, para que la gente lea)

## 📞 Cómo cambiar datos del local

Al inicio del archivo `menu-data.ts` está la información del local:

```typescript
export const restaurantInfo = {
  name: "JL Fast Food",
  slogan: "Rápido, Rico y Hecho Para Ti",
  address: "Manso de Velasco 704",
  hours: "Lun-Sáb: 08:00 - 20:00 hrs",
  instagram: "@fastfoodjl",
  whatsapp: "+569 79478552",
  logoPath: "/logo.png",
};
```

## ✅ Después de editar

Cuando guardes los cambios, la página se actualizará automáticamente (modo desarrollo). Si estás en el TV del local, solo refresca el navegador (F5).

## 🆘 ¿Necesitas ayuda?

Si quieres que yo haga los cambios por ti, solo dime:
- "Cambia el precio del Italiano a $6.000"
- "Agrega un Churrasco Queso a $5.200"
- "Elimina el Hot Dog del menú"

Y lo haré enseguida. ¡Tú decides si lo haces tú mismo o me lo pides a mí!

## 🔍 Vista previa de escenas específicas

Puedes ver una escena específica agregando `?scene=` a la URL:

- Hero: `https://preview-XXX.space-z.ai/?scene=hero`
- Churrascos: `https://preview-XXX.space-z.ai/?scene=menu0`
- Hamburguesas: `https://preview-XXX.space-z.ai/?scene=menu1`
- Completos: `https://preview-XXX.space-z.ai/?scene=menu2`
- Sándwiches: `https://preview-XXX.space-z.ai/?scene=menu3`
- Para Picar: `https://preview-XXX.space-z.ai/?scene=menu4`
- Cafetería: `https://preview-XXX.space-z.ai/?scene=menu5`
- Colaciones: `https://preview-XXX.space-z.ai/?scene=menu6`
- Agregados: `https://preview-XXX.space-z.ai/?scene=menu7`
- Info: `https://preview-XXX.space-z.ai/?scene=info`

Producto destacado individual:
- Italiano: `?scene=feat0`
- Hamburguesa Italiana: `?scene=feat1`
- Completo Italiano: `?scene=feat2`
- Papas Grande: `?scene=feat3`
- Capuccino: `?scene=feat4`
- Pulpa al Jugo: `?scene=feat5`
