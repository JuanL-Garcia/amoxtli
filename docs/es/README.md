# Documentación de Amoxtli

[English](../en/README.md)

- [Prueba de viabilidad en iPad](development/ipad-viability.md)

## Aplicación

La aplicación usa Expo SDK 58 y TypeScript estricto. Su identificador de instalación es `com.juanlgarcia.amoxtli` en iOS y Android. La prueba de iPad está en el commit `6281593` y usa `com.juanlgarcia.amoxtli.probe`.

`src/features/` agrupa biblioteca, capítulos y lector. `src/storage/` reserva el espacio para SQLite y los archivos privados. Las pantallas llamarán a operaciones de la biblioteca y del lector para acceder a los datos.

## Ramas

| Rama | Uso |
| --- | --- |
| `main` | Versiones estables. Recibe cambios validados mediante pull requests desde `develop`. |
| `develop` | Integración del trabajo para la próxima versión. |
| `feature/<nombre>` y `fix/<nombre>` | Ramas de trabajo creadas desde `develop`. Regresan a `develop` mediante pull request. |

Con Node.js 22.23.2 y npm disponibles, ejecuta `npm ci` desde la raíz. Usa `npm start` para abrir Metro y `npm exec -- tsc --noEmit` para verificar tipos. En Windows PowerShell puedes usar `npm.cmd`.
