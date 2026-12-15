# Pruebas automatizadas

Dos tipos de pruebas, sin dependencias nuevas en `package.json`:

| Carpeta | Tipo | Comando |
|---|---|---|
| `unitarias/` | Contenido de las 4 unidades, reglas de aprobación y desbloqueo, lógica de los ejercicios | `npm run test:unit` |
| `e2e/` | Recorridos en el navegador (Chromium) con un Supabase simulado | `npm run test:e2e` |

Los resultados de la última ejecución están en `INFORME_PRUEBAS.md`.

## Requisitos

- Node.js 22 o superior y las dependencias del proyecto (`npm install`).
- Solo para las pruebas e2e: Playwright, que no queda en `package.json`:

  ```powershell
  npm install --no-save playwright
  npx playwright install chromium
  ```

## Pruebas unitarias

```powershell
npm run test:unit
```

No necesitan navegador ni conexión: importan el código de `src/` y revisan datos y reglas.

## Pruebas de extremo a extremo (e2e)

1. Compilar la aplicación apuntando al servidor simulado (en lugar de Supabase real):

   ```powershell
   $env:VUE_APP_SUPABASE_URL="http://localhost:54321"
   $env:VUE_APP_SUPABASE_ANON_KEY="clave-de-prueba"
   npx vue-cli-service build --dest pruebas-automatizadas/e2e/dist-test
   ```

   Después, cierra esa terminal o borra las dos variables, para que `npm run serve` y `npm run build` vuelvan a usar el `.env` del proyecto.

2. En una terminal, iniciar el servidor simulado (app en el puerto 8201 y Supabase simulado en el 54321):

   ```powershell
   npm run test:e2e:servidor
   ```

3. En otra terminal, ejecutar las pruebas:

   ```powershell
   npm run test:e2e
   ```

Cada caso imprime `OK` o `FALLA`. Las capturas y `resultados.json` quedan en `e2e/resultados/` (carpeta ignorada por git, igual que `e2e/dist-test/`).

## Alcance

- Las pruebas no se conectan a Supabase ni a Google y no usan datos reales: la sesión y las tablas se simulan.
- Las políticas RLS y las funciones SQL se verifican aparte, con cuentas de alumno y de docente en el proyecto de Supabase.
