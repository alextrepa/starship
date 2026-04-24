set quiet
set dotenv-load
set ignore-comments

project_name := "Rocket"
pnpm_cmd := "corepack pnpm"

[private]
default: help

[doc("Displays this help and exit")]
help:
    echo >&2 "\n{{project_name}}\n"
    echo >&2 "Usage:"
    echo >&2 "just RECIPE [PARAMETERS]\n"
    just --list --unsorted

[doc("Installs project dependencies with pnpm")]
[group('common')]
install:
    echo >&2 "[1/1] Installing dependencies"
    {{pnpm_cmd}} install

[doc("Starts the local Vite development server")]
[group('common')]
[script("bash")]
start:
    if [ ! -d node_modules ]; then
      echo >&2 "[1/2] Installing dependencies"
      {{pnpm_cmd}} install
    fi
    echo >&2 "[2/2] Starting local app"
    {{pnpm_cmd}} dev -- --host 0.0.0.0

[doc("Runs ESLint for the project")]
[group('common')]
lint:
    echo >&2 "[1/1] Running ESLint"
    {{pnpm_cmd}} lint

[doc("Stops the local app workflow placeholder")]
[group('common')]
stop:
    echo >&2 "No managed background process is configured yet. Stop the active Vite terminal with Ctrl+C."

[doc("Shows local logs workflow placeholder")]
[group('common')]
logs:
    echo >&2 "Logs stream directly in the terminal where 'just start' is running."

[doc("Removes local build artifacts")]
[group('common')]
clean:
    echo >&2 "[1/1] Cleaning dist output"
    rm -rf dist
