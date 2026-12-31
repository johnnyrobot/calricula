"""Pin the public HTTP operations and complete OpenAPI schema."""

import hashlib
import json
import os
from pathlib import Path

from app.main import app


SNAPSHOTS = Path(__file__).parent / "snapshots"


def check_snapshot(name: str, lines: list[str]) -> None:
    path = SNAPSHOTS / name
    if os.environ.get("UPDATE_API_SNAPSHOT") == "1":
        SNAPSHOTS.mkdir(exist_ok=True)
        path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    else:
        assert lines == path.read_text(encoding="utf-8").splitlines()


def test_routes():
    spec = app.openapi()
    routes = sorted(
        f"{method.upper()} {path}"
        for path, operations in spec["paths"].items()
        for method in operations
        if method in {"get", "put", "post", "delete", "options", "head", "patch", "trace"}
    )
    check_snapshot("routes.txt", routes)


def test_openapi_hash():
    spec = app.openapi()
    digest = hashlib.sha256(json.dumps(spec, sort_keys=True).encode()).hexdigest()
    check_snapshot("openapi.sha256", [digest])
