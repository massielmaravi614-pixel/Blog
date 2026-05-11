# Security

Este proyecto usa LocalStorage para persistencia local de datos.

## Consideraciones de seguridad

- No uses esta aplicación en producción sin un backend seguro.
- En un entorno real, guarda contraseñas con hashing seguro (bcrypt, Argon2).
- Usa HTTPS para proteger datos en tránsito.
- Valida y sanitiza siempre la entrada de usuario en el servidor.
- Evita almacenar credenciales sensibles en texto plano.
