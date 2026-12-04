# 🎁 Amigo secreto · Secret Santa

*[English below](#english)*

Sorteo de amigo secreto gratis, desde el celular, sin instalar nada y sin registrarse.

1. Escribí los nombres de los participantes (el número de WhatsApp es opcional).
2. Tocá **Sortear**.
3. Mandale a cada uno su link por WhatsApp con un botón.
4. Cada persona abre su link y ve **solo** a quién le regala.

## Cómo funciona

- **Nada sale de tu celular.** El sorteo se hace en tu navegador. No hay servidor, base de datos ni cuentas.
- **Cada link lleva su propio resultado, cifrado** (AES-GCM) en la parte que va después del `#`. Los navegadores nunca le mandan esa parte al servidor, así que el resultado no queda guardado en ningún lado.
- **El mensaje de WhatsApp no muestra el resultado**, solo el link. Quien organiza no se entera, salvo que abra los links de los demás.
- **El sorteo forma un solo círculo:** nadie se regala a sí mismo y no quedan dos personas regalándose entre sí. Se puede marcar parejas que no deben tocarse.
- **Si cerrás la página**, el sorteo queda guardado en tu navegador para que puedas reenviar links.
- **"Esta Navidad":** la página muestra cuántos sorteos se hicieron este año y cuántos regalos suman. Lo cuenta un contador propio en Cloudflare (`contador/`) que recibe solo la cantidad de personas de cada sorteo y guarda únicamente los totales por año.
- **Estadísticas anónimas con [GoatCounter](https://www.goatcounter.com):** solo se cuentan visitas y eventos con nombres fijos (por ejemplo `sorteo-personas-6-10`), con una imagen de 1×1 y sin cargar scripts de afuera. Nunca se mandan nombres, teléfonos, resultados ni links. Se respetan "No rastrear" y el Control Global de Privacidad, y desde `seguridad.html` se puede apagar.

El sorteo está en un solo archivo, `index.html`, publicado con GitHub Pages. En `seguridad.html` está la explicación para el público, en lenguaje simple.

La página tiene una política de seguridad de contenido (`default-src 'none'`), así que el navegador no la deja conectarse por detrás con ningún sitio ni cargar nada de afuera.

## Licencia

MIT

---

## English

A free Secret Santa draw that runs on your phone: no app to install, no sign-up.

1. Type the participants' names (the WhatsApp number is optional).
2. Tap **Draw names**.
3. Send each person their link over WhatsApp with one tap.
4. Each person opens their link and sees **only** who they're giving a gift to.

The page picks Spanish or English from your browser's language, and you can switch with the **ES | EN** buttons.

**Nothing leaves your phone.** The draw runs in your browser, with no server, database or accounts. Each person's result is encrypted (AES-GCM) inside their own link, after the `#`, a part that browsers never send to a server. Visits are counted anonymously with [GoatCounter](https://www.goatcounter.com), using fixed event names only: no names, phone numbers, results or links are ever sent, and "Do Not Track" and Global Privacy Control are respected. See `seguridad.html` for the plain-language explanation.
