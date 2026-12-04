-- Una fila por año con los totales. Nada más.
CREATE TABLE IF NOT EXISTS totales (
  anio INTEGER PRIMARY KEY,
  sorteos INTEGER NOT NULL DEFAULT 0,
  regalos INTEGER NOT NULL DEFAULT 0,
  actualizado TEXT
);
