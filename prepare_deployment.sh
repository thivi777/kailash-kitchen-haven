#!/usr/bin/env bash
set -euo pipefail

echo "=== 1. Checking Kailash Kitchen Backend ==="
npm --prefix kailash-kitchen-backend ci
npm --prefix kailash-kitchen-backend run check

echo "=== 2. Building Kailash Kitchen Storefront UI ==="
npm --prefix kailash-kitchen-ui ci
npm --prefix kailash-kitchen-ui run build

echo "=== 3. Building Kailash Kitchen Admin Portal ==="
npm --prefix kailash-kitchen-admin ci
npm --prefix kailash-kitchen-admin run build

echo "=== All deployment readiness checks passed! ==="
