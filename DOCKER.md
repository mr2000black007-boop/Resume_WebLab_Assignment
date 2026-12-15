# Docker Setup — Assignment-1 (Resume & Bio-data Website)

## Run with Docker Compose (recommended)

```bash
cd "C:\Users\moses\Downloads\Assignment1"

# Build and start the container
docker-compose up --build

# Visit the site
# http://localhost:8080
```

Stop with `docker-compose down`.

## Run with plain Docker

```bash
cd "C:\Users\moses\Downloads\Assignment1"

# Build the image
docker build -t assignment1-website .

# Run the container
docker run -d -p 8080:80 --name assignment1-website assignment1-website

# Visit http://localhost:8080
```

## What it does

- Uses the official `nginx:alpine` image (lightweight production web server).
- Copies all HTML, CSS, JS, and assets into `/usr/share/nginx/html`.
- Exposes port `80` inside the container, mapped to `8080` on your machine.
- No Node.js or build step required — it's a pure static site.

## Files

| File | Purpose |
|------|---------|
| `Dockerfile` | Builds the nginx image with the website |
| `docker-compose.yml` | Defines the service, port mapping, and container name |
| `.dockerignore` | Keeps build context small (excludes git, docs, etc.) |
