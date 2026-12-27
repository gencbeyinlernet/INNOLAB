#!/usr/bin/env bash
# Geçici bir Postgres kurar, geçişi uygular, yetki testlerini çalıştırır, sonra siler.
set -euo pipefail
cd "$(dirname "$0")/.."
B=$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | tail -1 || true); [ -n "$B" ] && PATH="$B:$PATH"
D=$(mktemp -d); K=(); [ "$(id -u)" = 0 ] && { chown postgres "$D"; K=(setpriv --reuid=postgres --regid=postgres --clear-groups); }
son() { "${K[@]}" pg_ctl -D "$D/v" -m immediate stop >/dev/null 2>&1 || true; rm -rf "$D"; }; trap son EXIT
"${K[@]}" env LC_ALL=C.UTF-8 initdb -D "$D/v" -U postgres -E UTF8 -A trust >/dev/null
"${K[@]}" pg_ctl -D "$D/v" -w -o "-k $D -c listen_addresses=''" -l "$D/log" start >/dev/null
Q=(psql -h "$D" -U postgres -v ON_ERROR_STOP=1 -q)
# Supabase'in hazır verdiği roller ve auth.uid() yerine geçen en küçük kurulum
"${Q[@]}" -c "create role anon; create role authenticated; create schema auth; create table auth.users(id uuid primary key); create function auth.uid() returns uuid language sql stable as \$\$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid \$\$; grant usage on schema auth to anon, authenticated; alter default privileges in schema public grant all on tables to anon, authenticated;"
for f in supabase/migrations/*.sql; do "${Q[@]}" -f "$f"; done
"${Q[@]}" -f tests/db.sql 2>&1 >/dev/null | sed 's/^psql:[^ ]* //'
echo "Veritabanı yetki testleri tamam"
