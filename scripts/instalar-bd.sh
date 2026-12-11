#!/usr/bin/env bash
# =====================================================================
# Crea la base de datos tetuan_centro ejecutando los scripts de bd/ en orden
# 1º DAW · Sistemas Informáticos
# Autor: Wenzel Addug
#
# Uso: ./scripts/instalar-bd.sh [usuario]      (por defecto: root)
# =====================================================================

set -euo pipefail

USUARIO="${1:-root}"
CARPETA="$(cd "$(dirname "$0")/../bd" && pwd)"

# ¿Qué cliente hay instalado? (XAMPP trae mysql, Linux puede traer mariadb)
if command -v mysql >/dev/null 2>&1; then
    CLIENTE="mysql"
elif command -v mariadb >/dev/null 2>&1; then
    CLIENTE="mariadb"
else
    echo "ERROR: no encuentro el cliente mysql ni mariadb." >&2
    exit 1
fi

read -r -s -p "Contraseña de ${USUARIO} (Intro si no tiene): " CLAVE
echo

for fichero in "$CARPETA"/0*.sql; do
    echo "-> $(basename "$fichero")"
    if [ -n "$CLAVE" ]; then
        MYSQL_PWD="$CLAVE" "$CLIENTE" -u "$USUARIO" < "$fichero" > /dev/null
    else
        "$CLIENTE" -u "$USUARIO" < "$fichero" > /dev/null
    fi
done

echo "Base de datos tetuan_centro creada."
