# ---- build React ----
FROM node:20-alpine AS web
WORKDIR /web
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# ---- Python app ----
FROM python:3.12-slim
WORKDIR /app
COPY backend/requirements.txt backend/
RUN pip install --no-cache-dir -r backend/requirements.txt
COPY backend/ backend/
COPY --from=web /web/dist frontend/dist
ENV DATABASE_PATH=/data/liaxon.db PORT=8000
VOLUME /data
WORKDIR /app/backend
CMD ["sh","-c","gunicorn -w 2 -b 0.0.0.0:${PORT} wsgi:app"]
