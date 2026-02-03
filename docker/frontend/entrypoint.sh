#!/bin/sh
set -e

PUID=${PUID:-1000}
PGID=${PGID:-1000}

if ! getent group "$PGID" >/dev/null; then
  addgroup -g "$PGID" appgroup
fi

GROUP_NAME=$(getent group "$PGID" | cut -d: -f1)

if getent passwd "$PUID" >/dev/null; then
    USER_NAME=$(getent passwd "$PUID" | cut -d: -f1)
else
    adduser -u "$PUID" -G "$GROUP_NAME" -D appuser
    USER_NAME="appuser"
fi

chown -R "$PUID:$PGID" /app/node_modules

exec su-exec "$PUID:$PGID" "$@"
