# Flujo: Login

## Descripción
Inicio de sesión de un usuario estándar en SauceDemo utilizando credenciales válidas, verificando el acceso correcto a la página de inventario.

## Precondiciones
- La aplicación SauceDemo está disponible en `https://www.saucedemo.com/`.
- Existe un usuario válido `standard_user` con contraseña `secret_sauce` dado de alta en el sistema.
- El navegador no tiene sesión previa iniciada (estado limpio).

## Pasos

| Paso | Acción | Datos | Resultado Esperado |
|------|--------|-------|---------------------|
| 1 | Navegar a la página de login | `https://www.saucedemo.com/` | Se muestra el formulario de login con los campos usuario y contraseña |
| 2 | Completar el campo usuario | `standard_user` | El campo usuario contiene el valor ingresado |
| 3 | Completar el campo contraseña | `secret_sauce` | El campo contraseña contiene el valor ingresado (oculto) |
| 4 | Pulsar el botón "Login" | — | El sistema procesa las credenciales y redirige al usuario |
| 5 | Verificar acceso exitoso | — | La URL contiene `/inventory.html` y se muestra el título "Products" |
