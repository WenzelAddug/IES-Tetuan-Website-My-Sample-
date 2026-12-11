#!/usr/bin/env bash
# =====================================================================
# Copia de seguridad de la base de datos tetuan_centro
# Guarda un .sql comprimido con la fecha y borra las copias de más de N días.
# 1º DAW · Sistemas Informáticos
# Autor: Wenzel Addug
#
# Uso:   ./scripts/copia-seguridad.sh [carpeta] [dias]
# Cron (todos los días a las 2:00):
#   0 2 * * * /ruta/al/proyecto/scripts/copia-seguridad.sh /var/copias 7
# =====================================================================

set -euo pipefail

BD="tetuan_centro"
USUARIO="${COPIAS_USUARIO:-tetuan_copias}"     # usuario de bd/05_usuarios.sql
CARPETA="${1:-$HOME/copias-tetuan}"
DIAS="${2:-7}"
FECHA="$(date +%Y-%m-%d_%H-%M)"
FICHERO="$CARPETA/${BD}_${FECHA}.sql.gz"
LOG="$CARPETA/copias.log"

# Comprobaciones
if ! [[ "$DIAS" =~ ^[0-9]+$ ]]; then
    echo "ERROR: los días tienen que ser un número." >&2
    exit 1
fi

if command -v mysqldump >/dev/null 2>&1; then
    VOLCADO="mysqldump"
elif command -v mariadb-dump >/dev/null 2>&1; then
    VOLCADO="mariadb-dump"
else
    echo "ERROR: no encuentro mysqldump." >&2
    exit 1
fi

mkdir -p "$CARPETA"

# La contraseña va en la variable MYSQL_PWD para que no salga en "ps"
if [ -z "${MYSQL_PWD:-}" ]; then
    read -r -s -p "Contraseña de ${USUARIO}: " MYSQL_PWD
    echo
    export MYSQL_PWD
fi

# Volcado con rutinas y triggers, comprimido
if "$VOLCADO" -u "$USUARIO" --routines --triggers --single-transaction "$BD" | gzip > "$FICHERO"; then
    TAMANO="$(du -h "$FICHERO" | cut -f1)"
    echo "$(date '+%F %T') OK    $FICHERO ($TAMANO)" >> "$LOG"
    echo "Copia guardada: $FICHERO ($TAMANO)"
else
    rm -f "$FICHERO"
    echo "$(date '+%F %T') ERROR al copiar $BD" >> "$LOG"
    echo "ERROR: no se pudo hacer la copia." >&2
    exit 1
fi

# Rotación: borro las copias antiguas
BORRADAS=0
while IFS= read -r -d '' viejo; do
    rm -f "$viejo"
    BORRADAS=$((BORRADAS + 1))
done < <(find "$CARPETA" -name "${BD}_*.sql.gz" -mtime +"$DIAS" -print0)

echo "Copias antiguas borradas (más de $DIAS días): $BORRADAS"
