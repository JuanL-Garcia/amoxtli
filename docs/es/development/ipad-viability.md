# Viabilidad de Amoxtli en iPad

## Entorno probado

- Dispositivo: iPad de sexta generación (A1893), iPadOS 17.7.11.
- Desarrollo: Windows, Node.js 22.23.2, npm 10.9.8 y Expo SDK 58.
- Compilación: GitHub Actions, runner macos-26 y Xcode 26.6.
- Instalación: AltStore Classic y AltServer en Windows por USB, con una cuenta gratuita de Apple.
- Identificador configurado: com.juanlgarcia.amoxtli.probe.

## Procedimiento verificado

1. Ejecutar Build iPad probe IPA desde Actions en la rama main.
2. Descargar amoxtli-ipad-probe desde Summary → Artifacts y extraer el ZIP.
3. Con AltServer abierto y el iPad conectado por USB, seleccionar el IPA en AltStore → My Apps → +.
4. Para renovar, ejecutar Refresh All en AltStore con AltServer disponible.
5. Para actualizar, instalar el nuevo IPA sobre la app existente, con el mismo identificador y la misma cuenta de Apple.

## Resultados

- La app arrancó en el iPad sin Metro ni conexión a internet.
- Tras cerrar y reabrir sin conexión, reaparecieron la fecha guardada en SQLite y la imagen importada.
- Refresh All terminó correctamente y conservó ambos datos.
- La build 2 se instaló sobre la primera y conservó ambos datos al reabrir sin conexión.

## Incidencia de instalación

AltStore intentó conectar con Remote AltServer y mostró un aviso sobre LocalDevVPN.
La instalación se completó usando AltServer en Windows por USB.

## Enlaces

- Workflow: ../../../.github/workflows/ios-probe.yml
- Primera ejecución exitosa: https://github.com/JuanL-Garcia/amoxtli/actions/runs/49428118319