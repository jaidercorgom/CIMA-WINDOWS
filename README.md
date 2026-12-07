# CIMA · Control Integral de Equipos en Alturas

Aplicación web instalable (PWA) para administrar hojas de vida, inventario, inspecciones y mantenimientos de equipos de trabajo en alturas, para varias empresas. Funciona en PC y en tablet Android, con los datos guardados **en el propio dispositivo** (no hay servidor ni cuentas), y se pasan de un dispositivo a otro con **copias de seguridad en ZIP**.

> Importante: **no hay sincronización automática.** Lo que cambias en un dispositivo no aparece en el otro hasta que creas una copia y la restauras allá.

## Contenido del repositorio

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Toda la aplicación (diseño, lógica y pantallas). |
| `manifest.webmanifest`, `icons/` | Hacen que se pueda instalar como aplicación. |
| `sw.js` | Permite abrirla sin internet después de la primera visita. |
| `plantilla/CIMA_plantilla_importacion_equipos.xlsx` | Excel para cargar muchos equipos de una vez. |

No hay claves, contraseñas ni credenciales en este repositorio, y no se necesitan.

## Probarla en tu PC (sin publicar)

1. Instala Python (python.org) si no lo tienes.
2. Abre una terminal en la carpeta del proyecto y ejecuta: `python -m http.server 8000`
3. Abre `http://localhost:8000` en Chrome o Edge.

(No abras `index.html` con doble clic: algunas funciones, como instalar y trabajar sin internet, necesitan una dirección web.)

## Publicarla en GitHub Pages (gratis)

1. Crea una cuenta en github.com y pulsa **New repository**. Ponle un nombre, por ejemplo `cima`.
2. En el plan gratuito, GitHub Pages normalmente funciona con repositorios **públicos**. Eso significa que cualquiera puede ver el código y abrir la aplicación, pero **nunca ve tus datos**: están solo en tu dispositivo.
3. Pulsa **Add file → Upload files**, arrastra el contenido de la carpeta `cima` (no la carpeta, sino lo que tiene dentro) y pulsa **Commit changes**.
4. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y pulsa **Save**.
5. Espera uno o dos minutos. Arriba verá la dirección, algo como `https://tu-usuario.github.io/cima/`. Ábrela.

Usa **siempre la misma dirección** en cada dispositivo: los datos se guardan por dirección.

## Instalarla

- **PC (Chrome o Edge):** abre la dirección, pulsa el icono de instalar en la barra de direcciones (o menú ⋮ → *Instalar CIMA*).
- **Tablet Android (Chrome):** abre la dirección, menú ⋮ → *Instalar aplicación* (o *Agregar a la pantalla principal*).

Abre la aplicación una vez con internet para que quede lista para usar sin conexión.

## Uso diario

1. **Elige o crea la empresa.** Cada empresa tiene su información completamente separada (inventario, hojas de vida, fotos, firmas, logo, control documental y copias).
2. **Configuración:** carga el logo y escribe el control documental (Código, Fecha, Emite, Versión).
3. **Inventario:** registra equipos uno a uno (el formulario pide una foto del equipo) o impórtalos con la plantilla de Excel.
4. **Hoja de vida:** registra inspecciones y mantenimientos con firma y fotos. La inspección anual (hecha por el fabricante) solo se marca como realizada o no realizada, con la fecha y la fecha de la siguiente. Si pasa el año sin registrarla, el equipo se ve con una etiqueta morada.
5. **PDF:** desde la hoja de vida, *Generar PDF* → *Descargar PDF*. También hay PDF individual por actividad.
6. **Exportar:** *Inventario → Exportar* genera Excel o CSV.

## Copias de seguridad y paso de datos entre PC y tablet

En **Configuración → Copias de seguridad**:

- **Crear copia de seguridad:** descarga un ZIP con equipos, hojas de vida, inspecciones, mantenimientos, fotos, firmas, directorio, logo y control documental de la empresa.
- **Compartir copia:** abre el menú de compartir del dispositivo (por ejemplo, Google Drive). Si no aparece, usa *Crear copia* y súbela a Drive a mano.
- **Importar copia:** carga un ZIP. La aplicación comprueba que no esté dañado, muestra la empresa, la fecha y cuántos equipos e historiales trae, y pide confirmación.
  - **Reemplazar:** la empresa queda igual a la copia. Antes te pide guardar una copia de lo actual.
  - **Combinar:** agrega lo que falta sin borrar nada (si un equipo está en los dos lados, gana el cambio más reciente y se suman las actividades).
  - Si la copia es de otra empresa, la aplicación avisa y exige que lo confirmes.

**Paso a paso PC → tablet:**
1. En el PC: Configuración → *Crear copia de seguridad*. Guarda el ZIP en la carpeta de esa empresa en su Google Drive.
2. En la tablet: abre CIMA, elige **la misma empresa**, Configuración → *Importar copia*, elige el ZIP (el selector de Android muestra Drive).
3. Revisa el resumen y restaura.

Para volver de la tablet al PC es igual, al revés.

**Reglas para no perder trabajo:** antes de trabajar en un dispositivo, restaura la copia más reciente; al terminar, crea una nueva. Trabaja en un solo dispositivo a la vez por empresa. Crea una copia al menos cada semana. Cada empresa puede guardar sus copias en su propia cuenta de Google Drive.

## Dónde se guardan los datos y qué cuidar

- Los datos viven en el navegador del dispositivo (IndexedDB), separados por empresa. **Si borras los datos del sitio o desinstalas el navegador, se pierden**: las copias de seguridad son tu protección.
- Configuración muestra cuánto espacio usa la empresa y avisa cuando el dispositivo tiene poco espacio libre. Las fotos se reducen antes de guardarlas. La aplicación **no borra nada automáticamente**.
- El espacio disponible depende de cada dispositivo; no hay un límite fijo.

## Actualizar la aplicación

1. Crea una copia de seguridad de cada empresa.
2. En GitHub: *Add file → Upload files* y sube el nuevo `index.html` (y `sw.js` si cambió; en `sw.js` sube el número `cima-v1` a `cima-v2`). *Commit changes*.
3. En los dispositivos, abre la aplicación con internet y recárgala un par de veces. Los datos no se tocan: no están en el código.

## Estado de las pruebas

Marcado con ✔ lo que probé yo en un navegador automático (Chromium) con la versión actual. ☐ queda para que lo pruebes tú en tus dispositivos.

| # | Prueba | Estado |
|---|---|---|
| 1-2 | Crear dos empresas | ✔ |
| 3-4 | Equipos en cada una, sin mezclarse | ✔ |
| 5 | Registrar inspecciones | ✔ |
| 6 | Registrar mantenimientos | ☐ (mismo formulario que inspecciones, no probado por separado) |
| 7 | Adjuntar fotografías | ✔ |
| 8 | Registrar firma | ✔ · recuperar firma desde el directorio ☐ |
| 9 | Generar hojas de vida en PDF | ☐ |
| 10 | Buscar equipos y filtros | ✔ búsqueda · filtros ☐ |
| 11-12 | Crear y descargar copia completa | ✔ |
| 13 | Restaurar en otro dispositivo | ☐ (probado entre empresas del mismo navegador; falta PC ↔ tablet) |
| 14-15 | Aparecen equipos, historiales, fotos y firmas | ✔ |
| 16 | Se pueden seguir editando | ☐ |
| 17 | Sin duplicados al restaurar o combinar | ✔ |
| 18 | Funcionamiento en PC | ☐ |
| 19 | Funcionamiento en tablet Android | ☐ (solo vi la pantalla vertical en un navegador automático) |
| 20 | Google Drive | ☐ (flujo manual: lo pruebas tú) |

También sin probar: la importación y exportación de Excel/CSV y la impresión directa.

## Limitaciones conocidas

- Sin sincronización automática ni usuarios con contraseña: quien abre la aplicación en un dispositivo ve los datos de ese dispositivo.
- La conexión directa con Google Drive no está implementada: se usa subir y bajar el ZIP a mano (o *Compartir*).
- Los PDF usan la letra estándar; símbolos raros o emojis en los datos pueden verse mal.
- Los equipos no se pueden eliminar, solo retirar de servicio (se conserva su historial).
- Si dos personas trabajan a la vez en la misma empresa en dos dispositivos, deben combinar copias con cuidado.
