# 🎁 Amigo secreto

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

El sorteo está en un solo archivo, `index.html`, publicado con GitHub Pages. En `seguridad.html` está la explicación para el público, en lenguaje simple.

La página tiene una política de seguridad de contenido (`default-src 'none'`), así que el navegador no la deja conectarse por detrás con ningún sitio ni cargar nada de afuera.

## Licencia

MIT
