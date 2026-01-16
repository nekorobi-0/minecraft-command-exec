FROM ghcr.io/astral-sh/uv:python3.13-alpine
WORKDIR /app
COPY backend/pyproject.toml backend/uv.lock ./
RUN uv sync --frozen

COPY . .
CMD ["uv", "run", "python", "backend/main.py"]