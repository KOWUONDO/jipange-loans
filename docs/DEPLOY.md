
# Deployment

## Local (development)
1. Copy backend/.env.example -> backend/.env and set values.
2. Copy frontend/.env.example -> frontend/.env
3. Start containers:
   docker-compose up --build
4. Run migrations:
   docker exec -it <backend_container> npm run migrate

## Production
- Use managed hosting or a VPS. Configure env vars, domain, and SSL.
