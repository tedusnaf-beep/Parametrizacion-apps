# Central App Router for Parametrización Apps

Este approuter central permite acceder a todas las aplicaciones de parametrización a través de rutas específicas.

## Rutas

- `/aprobacion` - Aprobación
- `/avisosproveedores` - Avisos Proveedores
- `/avisossolped` - Avisos Solped
- `/clase` - Clase
- `/compradortrabajoterceros` - Comprador Trabajo Terceros
- `/emailtemplates` - Email Templates
- `/formaspago` - Formas Pago
- `/justificacionversion` - Justificación Versión
- `/mailsatenea` - Mails Atenea
- `/marcarincompleta` - Marcar Incompleta
- `/moneda` - Moneda
- `/parametrizaciones` - Parametrizaciones
- `/plazos` - Plazos
- `/textoautomatizaciones` - Texto Automatizaciones
- `/tipo` - Tipo
- `/usuarios` - Usuarios
- `/usuariosdireaprovi` - Usuarios Directos Aprovi
- `/usuariouoexp` - Usuario UO Exp

## Configuración

Para que funcione, necesitas configurar destinos en el servicio de destino de SAP Cloud Platform.

En el cockpit, ve al servicio de destino y añade un destino para cada aplicación:

- **Nombre**: aprobacion (por ejemplo)
- **Tipo**: HTTP
- **URL**: https://<subaccount>-comredeiaparametrizacionaprobacion.cfapps.eu10.hana.ondemand.com (ajusta con tu subcuenta y región)
- **Autenticación**: OAuth2UserTokenExchange
- **Cliente ID**: (del servicio XSUAA de la app aprobacion)
- **Token Service URL**: https://<subaccount>.authentication.eu10.hana.ondemand.com/oauth/token (ajusta región)
- **Token Service User**: (usuario técnico)
- **Token Service Password**: (contraseña)

Repite para cada aplicación.

## Despliegue

Ejecuta `mbt build` para construir el MTA, luego `cf deploy` para desplegar.

## Desarrollo Local

Para desarrollo local, puedes configurar destinos locales o usar proxies.