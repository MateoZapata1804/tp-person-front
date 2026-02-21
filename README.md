# tp-person-front

Proyecto frontend para gestión de personas.

## Requisitos previos

- Node.js (versión recomendada: 18 o superior)
- npm (incluido con Node.js)

## Instalación

1. Clona el repositorio:

   ```
   git clone <url-del-repo>
   cd tp-person-front
   ```

2. Instala las dependencias:
   ```
   npm install
   ```

## Levantar el proyecto en modo desarrollo

1. Instala dependencias (si no lo hiciste antes):

   ```
   npm install
   ```

2. Inicia el servidor de desarrollo:

   ```
   npm run dev
   ```

3. Abre tu navegador y accede a:
   ```
   http://localhost:5173
   ```

## Notas

- El backend debe estar disponible en `http://localhost:3000/api`, ya que la aplicación necesita los endpoints del mismo (ver configuración en `src/app/http/http-request.ts`).
- El proyecto utiliza React, Material UI, React Hook Form y React Router.
