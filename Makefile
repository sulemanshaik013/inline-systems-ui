NPM ?= npm
PORT ?= 3000

.DEFAULT_GOAL := help

.PHONY: help install dev build preview typecheck clean

help:
	@echo Usage: make TARGET [PORT=3000]
	@echo.
	@echo   install     Install dependencies
	@echo   dev         Run the dev server on the given port
	@echo   build       Build the static site into out/
	@echo   preview     Serve the built site on the given port
	@echo   typecheck   Type-check the project
	@echo   clean       Remove build artifacts

install:
	$(NPM) install

dev:
	$(NPM) run dev -- --port $(PORT)

build:
	$(NPM) run build

preview:
	npx --yes serve out --listen $(PORT)

typecheck:
	$(NPM) run typecheck

clean:
	@if exist .next rmdir /s /q .next
	@if exist out rmdir /s /q out
