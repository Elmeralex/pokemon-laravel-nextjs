set shell := ["bash", "-euo", "pipefail", "-c"]
set windows-shell := ["powershell.exe", "-NoLogo", "-NoProfile", "-Command"]

default: setup

# Setup the docker container
# First-time setup after cloning
setup:
    docker compose build
    docker compose run --rm backend composer install
    docker compose run --rm backend php -r "file_exists('.env') || copy('.env.example', '.env');"
    docker compose run --rm backend php artisan key:generate
    docker compose run --rm backend php -r "touch('database/database.sqlite');"
    docker compose run --rm backend php artisan migrate --force
    docker compose run --rm frontend npm install

# Check the docker container
check:
    docker compose run --rm backend php -v
    docker compose run --rm backend composer -V
    docker compose run --rm backend php artisan --version

# Start the docker container
up:
    docker compose up -d --wait

[windows]
open:
    Start-Process "http://localhost:3000"

[macos]
open:
    open http://localhost:3000

[linux]
open:
    xdg-open http://localhost:3000

# Stop everything
down:
    docker compose down

# Reload the docker frontend container
reload:
    docker compose restart frontend

