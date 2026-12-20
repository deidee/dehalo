# deHalo

_Goudgeel is de huisstijlkleur van [deNous](https://denous.nl/)._ Net als [deJade](https://github.com/deidee/dejade) is deHalo geen vaste kleurcode, maar een bandbreedte waarbinnen de kleur pseudo-willekeurig varieert. De naam verwijst naar de halo: een lichtkrans, als metafoor voor intellect en verlichting.

## Definitie

In de notatie van de oorspronkelijke deJade-definitie:

```python
fill(random(.875, 1), random(.625, 1), random(0, .125), .5)
```

De 8-bits implementaties kiezen onafhankelijk en uniform uit de volgende inclusieve grenzen:

| Kanaal | Minimum | Maximum |
| --- | ---: | ---: |
| R | 224 | 255 |
| G | 160 | 255 |
| B | 0 | 31 |

Dat zijn 98.304 mogelijke RGB-kleuren vóór toepassing van de dekking. De standaardkleur is dekkend; de oorspronkelijke definitie gebruikt een dekking van 50%.

## Gebruik

Kopieer de CSS en eventueel JavaScript naar je project. De repository bevat zowel het compacte als het leesbare stijlblad.

```html
<link rel="stylesheet" href="css/dehalo.min.css">
<div class="bg-dehalo">Goud</div>
<div class="bg-dehalo dehalo-t">Halftransparant goud</div>
```

| Class | Eigenschap |
| --- | --- |
| `bg-dehalo` | `background-color` |
| `border-dehalo` | `border-color` (met een dunne, doorlopende rand) |
| `fill-dehalo` | SVG-vulkleur |
| `stroke-dehalo` | SVG-lijnkleur (met een dunne lijn) |
| `text-dehalo` | Tekstkleur |
| `dehalo-t` | Gebruik de halftransparante variant op dit element en zijn afstammelingen |

De CSS-variabele `--dehalo` bepaalt de kleur. `--dehalo-t` is dezelfde kleur met 50% dekking. Het standaardpaar wordt bij het bouwen van het stijlblad eenmaal gegenereerd.

Let op: deHalo is een huisstijlkleur, geen gegarandeerd toegankelijke tekstkleur. Met name op lichte achtergronden is het contrast te laag voor gewone tekst. Gebruik een voldoende donkere tekstkleur op goudgele vlakken en controleer het contrast in de daadwerkelijke toepassing.

### JavaScript

```html
<script src="js/dehalo.js" defer></script>
```

```js
deHalo();      // rgb(...)
deHalo(.5);    // rgba(..., 0.5)
```

Gebruik `randomizeDeHalo()` als je verschillende kleuren per element wilt, zoals bij de blokjes van een logo. Het attribuut `data-dehalo` is een expliciete opt-in. Er worden geen gebeurtenissen, timers of sensoren automatisch geactiveerd.

```html
<div class="bg-dehalo" data-dehalo></div>
<div class="bg-dehalo" data-dehalo></div>
<script src="js/dehalo.js"></script>
<script>
    randomizeDeHalo();
</script>
```

De functie kiest standaard een halftransparante kleur per element en schrijft die naar de lokale CSS-variabele `--dehalo`. Met `randomizeDeHalo(document, 1)` worden de kleuren dekkend. Je kunt ook een specifieke container als eerste argument meegeven. De functie retourneert het aantal ingekleurde elementen.

### Sass

```scss
@use "scss/dehalo" as halo;

.logo-block {
  background-color: halo.deHalo(.5);
}
```

Voor elke aanroep wordt een nieuwe kleur gegenereerd tijdens het compileren. Gebruik de JavaScript-functie voor variatie tijdens het bekijken van de pagina.

## Ontwikkeling

```sh
npm ci
npm run build
npm test
```

Open [test/demo.html](test/demo.html) lokaal in een browser om de kleuren op een lichte of donkere achtergrond te bekijken en opnieuw te genereren.

De CSS wordt met Dart Sass gebouwd. Beide CSS-bestanden bevatten dezelfde kleurwaarden; alleen de opmaak verschilt. Het pakket heeft geen runtime-afhankelijkheden.

Er is geen openbare licentie en het pakket wordt niet automatisch gepubliceerd.
