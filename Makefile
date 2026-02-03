
DOCKER_COMPOSE = docker-compose

.PHONY: up down logs restart build shell-frontend frontend-install init

init:
	cp -n .env.example .env || true
	sed -i 's/PUID=1000/PUID=$(shell id -u)/' .env
	sed -i 's/PGID=1000/PGID=$(shell id -g)/' .env
	$(DOCKER_COMPOSE) build
	$(DOCKER_COMPOSE) up -d

up:
	@if [ ! -f .env ]; then \
		cp .env.example .env; \
		sed -i 's/PUID=1000/PUID=$(shell id -u)/' .env; \
		sed -i 's/PGID=1000/PGID=$(shell id -g)/' .env; \
	fi
	$(DOCKER_COMPOSE) up -d

down:
	$(DOCKER_COMPOSE) down

restart:
	$(DOCKER_COMPOSE) restart

build:
	$(DOCKER_COMPOSE) build

logs:
	$(DOCKER_COMPOSE) logs -f

logs-frontend:
	$(DOCKER_COMPOSE) logs -f frontend

logs-nginx:
	$(DOCKER_COMPOSE) logs -f nginx

frontend-install:
	$(DOCKER_COMPOSE) exec frontend npm install

shell-frontend:
	$(DOCKER_COMPOSE) exec frontend sh
