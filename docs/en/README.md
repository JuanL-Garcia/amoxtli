# Amoxtli documentation

[Español](../es/README.md)

- [iPad viability test](development/ipad-viability.md)

## Application

The app uses Expo SDK 58 and strict TypeScript. Its installation identifier is `com.juanlgarcia.amoxtli` on iOS and Android. The iPad probe is available at commit `6281593` and uses `com.juanlgarcia.amoxtli.probe`.

`src/features/` groups the library, chapters, and reader. `src/storage/` provides a place for SQLite and private file storage. Screens will access data through library and reader operations.

## Branches

| Branch | Purpose |
| --- | --- |
| `main` | Stable versions. Receives validated changes through pull requests from `develop`. |
| `develop` | Integration branch for the next release. |
| `feature/<name>` and `fix/<name>` | Working branches created from `develop`. Merge back into `develop` through pull requests. |

With Node.js 22.23.2 and npm available, run `npm ci` from the project root. Use `npm start` to open Metro and `npm exec -- tsc --noEmit` to type-check. On Windows PowerShell, you can use `npm.cmd`.
