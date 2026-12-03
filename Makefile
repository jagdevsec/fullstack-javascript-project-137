install:
	npm ci

develop:
	npx vite

build:
	npx vite build

lint:
	npx oxlint

format:
	npx oxfmt

format-check:
	npx oxfmt --check

.PHONY: install develop build lint format format-check
