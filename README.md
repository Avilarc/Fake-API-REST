# API REST Tienda Ficticia

![Node.js](https://img.shields.io/badge/Node.js-v14+-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-v4+-blue.svg)
![Express](https://img.shields.io/badge/Express-v4+-white.svg)
![Prisma](https://img.shields.io/badge/Prisma-v5+-blueviolet.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

Una API RESTful robusta y escalable para una plataforma de comercio electrónico, construida con tecnologías modernas y mejores prácticas de desarrollo. Diseñada para ser segura, eficiente y fácil de mantener.

## 🚀 Características Principales

*   **Autenticación y Autorización**:
    *   Registro e inicio de sesión seguro con **JWT** (JSON Web Tokens).
    *   Control de acceso basado en roles (**RBAC**): `ADMIN` y `CUSTOMER`.
    *   Hashing de contraseñas con `bcrypt`.
*   **Gestión de Productos**:
    *   CRUD completo (Crear, Leer, Actualizar, Eliminar).
    *   Paginación eficiente para listados grandes.
    *   Control de stock.
*   **Gestión de Ordenes de Compra**:
    *   Creación de ordenes con múltiples items.
    *   Validación de stock en tiempo real y transacciones atómicas (ACID) para garantizar la integridad de datos.
    *   Historial de ordenes por usuario.
*   **Seguridad y Calidad**:
    *   Validación de datos de entrada robusta usando **Zod**.
    *   Manejo de errores centralizado.
    *   Tests de integración con **Jest** y **Supertest**.
*   **Documentación**:
    *   Documentación interactiva de API con **Swagger/OpenAPI**.

## 🛠️ Tecnologías Utilizadas

*   **Lenguaje**: TypeScript
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **ORM**: Prisma (con SQLite para desarrollo/demo, fácilmente adaptable a PostgreSQL/MySQL)
*   **Validación**: Zod
*   **Testing**: Jest, Supertest
*   **Documentación**: Swagger UI Express

## 📦 Instalación y Configuración

1.  **Clonar el repositorio**:
    ```bash
    git clone https://github.com/tu-usuario/api-rest-tienda-ficticia.git
    cd api-rest-tienda-ficticia
    ```

2.  **Instalar dependencias**:
    ```bash
    npm install
    ```

3.  **Configurar variables de entorno**:
    Crea un archivo `.env` en la raíz (puedes copiar el ejemplo si existe, o usar el siguiente):
    ```env
    DATABASE_URL="file:./dev.db"
    JWT_SECRET="tu_super_secreto_jwt"
    PORT=3000
    ```

4.  **Inicializar la base de datos**:
    ```bash
    npx prisma migrate dev --name init
    ```

5.  **Poblar base de datos (Seed)** (Opcional pero recomendado):
    Crea usuarios admin/customer y productos de prueba.
    ```bash
    npm run seed
    ```

## ▶️ Ejecución

### Modo Desarrollo
```bash
npm run dev
```
El servidor iniciará en `http://localhost:3000`.

### Tests
Ejecutar la suite de pruebas automatizadas:
```bash
npm test
```

## 📚 Documentación de la API

Una vez iniciado el servidor, visita:
👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

Aquí podrás explorar todos los endpoints y probarlos directamente desde el navegador.

## 🔗 Endpoints Destacados

| Método | Endpoint | Descripción | Rol Requerido |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Registrar nuevo usuario | Público |
| `POST` | `/api/auth/login` | Iniciar sesión | Público |
| `GET` | `/api/products` | Listar productos (con paginación) | Público |
| `POST` | `/api/orders` | Crear una orden de compra | Customer |
| `GET` | `/api/orders` | Ver mis ordenes | Customer |
| `POST` | `/api/products` | Crear producto | Admin |

---

