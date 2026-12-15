# iPad viability test

[Español](../../es/development/ipad-viability.md)

The probe was tested on a sixth-generation iPad (A1893) running iPadOS 17.7.11. GitHub Actions built the unsigned IPA with Xcode 26.6 on `macos-26`. AltStore Classic and AltServer on Windows signed and installed it over USB using a free Apple account.

- The probe launched offline and recovered a saved SQLite record and an imported image after reopening.
- AltStore's Refresh All renewed the signing and preserved both items.
- Build 2 installed over build 1 and preserved both items after reopening offline.

[Build workflow](../../../.github/workflows/ios-probe.yml) · [First successful run](https://github.com/JuanL-Garcia/amoxtli/actions/runs/49428118319)
