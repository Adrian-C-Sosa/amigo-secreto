# Contador de "Esta Navidad"

Un contador chiquito que suma cuántos sorteos se hicieron con la página y cuántos regalos son (una persona = un regalo). Corre gratis en Cloudflare y guarda **solo los totales de cada año**: ningún nombre, teléfono, resultado ni dirección IP.

Para instalarlo se tarda unos 10 minutos y no hace falta saber programar. Los nombres de los menús de Cloudflare pueden cambiar un poco con el tiempo.

## 1. Crear la cuenta

Entrá a **dash.cloudflare.com/sign-up** y creá una cuenta gratis. No hace falta tarjeta ni tener un dominio.

## 2. Crear la base de datos

1. En el menú de la izquierda, entrá a **Storage & databases → D1 SQL database** y tocá **Create database**.
2. Ponele de nombre `amigo-secreto` y creala.
3. Abrí la base, andá a la pestaña **Console**, pegá esto y tocá **Execute**:

   ```sql
   CREATE TABLE IF NOT EXISTS totales (
     anio INTEGER PRIMARY KEY,
     sorteos INTEGER NOT NULL DEFAULT 0,
     regalos INTEGER NOT NULL DEFAULT 0,
     actualizado TEXT
   );
   ```

## 3. Crear el contador (Worker)

1. En el menú de la izquierda, entrá a **Compute → Workers & Pages**, tocá **Create** y elegí empezar desde **Hello World**.
2. Ponele de nombre `amigo-secreto-contador` y tocá **Deploy**.
3. Tocá **Edit code**, borrá todo lo que hay, pegá el contenido completo de [`worker.js`](worker.js) y tocá **Deploy**.

## 4. Conectar el contador con la base

1. En el Worker, andá a **Bindings** (o **Settings → Bindings**) y tocá **Add binding**.
2. Elegí **D1 database**.
3. En **Variable name** escribí exactamente `DB` y elegí la base `amigo-secreto`.
4. Guardá. Si te pregunta, volvé a hacer **Deploy**.

## 5. Apagar el registro de actividad

Cloudflare guarda por defecto un registro de cada pedido al Worker. Para que el contador no guarde nada más que los totales:

1. En el Worker, andá a **Settings → Observability**.
2. Desactivá **Workers Logs** y guardá.

## 6. Probarlo y pasarme la dirección

1. Copiá la dirección del Worker. Aparece en su página y se ve así: `https://amigo-secreto-contador.TU-USUARIO.workers.dev`.
2. Abrila en el navegador agregándole `/totales` al final. Tiene que mostrar algo así:

   ```json
   {"anio":2026,"sorteos":0,"regalos":0,"actualizado":null}
   ```

3. Pasame esa dirección (sin el `/totales`) y la conecto a la página.

## Para tener en cuenta

- Los números se reinician solos cada año, porque se guarda una fila por año.
- El contador solo acepta pedidos que vienen de la página del sorteo, y cantidades de 3 a 100 personas. Aun así es un contador público: alguien con conocimientos técnicos podría inflarlo a propósito.
- En el plan gratis, la base permite 100.000 escrituras por día. Cada sorteo usa una sola.
