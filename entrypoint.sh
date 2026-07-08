#!/bin/sh
set -e

echo "Waiting for database..."
until python - <<'EOF'
import os, sys, time
import psycopg2
from urllib.parse import urlparse

url = os.environ.get("DATABASE_URL", "")
parsed = urlparse(url)
try:
    conn = psycopg2.connect(
        dbname=parsed.path.lstrip("/"),
        user=parsed.username,
        password=parsed.password,
        host=parsed.hostname,
        port=parsed.port or 5432,
    )
    conn.close()
except Exception:
    sys.exit(1)
EOF
do
  echo "Database not ready yet, retrying in 2s..."
  sleep 2
done

echo "Database is ready."

echo "Applying migrations..."
python manage.py migrate --noinput

# shellcheck disable=SC2145
echo "Starting: $@"
exec "$@"