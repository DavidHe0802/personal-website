# Stage 1: Build React frontend
FROM node:20-alpine AS frontend
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Python backend (uvicorn) + serve static
FROM python:3.12-slim AS production
WORKDIR /app
COPY requirements.txt .
# Longer timeout for slow/unstable networks (default is 15s)
ENV PIP_DEFAULT_TIMEOUT=120
RUN pip install --no-cache-dir -r requirements.txt
COPY backend ./backend
COPY --from=frontend /app/dist ./dist
ENV AGENT_API_URL=
EXPOSE 8080
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8080"]
