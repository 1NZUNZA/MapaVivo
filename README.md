# MapaVivo | Defensa del Territorio — Proyecto Web

Web interactiva sobre **defensa del territorio**: muestra información ambiental y de especies (p. ej., *jaguar*) al presionar un botón, resaltando la importancia de **delimitaciones**, **áreas naturales protegidas** y **derechos comunitarios**.

Al presionar un botón en la página principal, el sitio muestra información ambiental y de especies representativas, como el jaguar, usando datos obtenidos de una API pública.

El objetivo del proyecto es visualizar de forma sencilla el vínculo entre la biodiversidad y la defensa del territorio, promoviendo el conocimiento y el cuidado del entorno natural.


## Arquitectura
- **client/** (React + Vite): UI con botón central y panel informativo.
- **server/** (Node + Express): endpoints REST
  - `GET /api/species-info?name=jaguar`
  - `GET /api/protected-areas`

## Inicio rápido
```bash
cd server
npm i
cp .env.example .env
npm run dev

# en otra terminal
cd ../client
npm i
npm run dev
