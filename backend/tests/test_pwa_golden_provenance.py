"""Ensure the PWA parity fixture still describes the backend sources."""

import hashlib
import json
from pathlib import Path

import pytest


BACKEND = Path(__file__).resolve().parents[1]
GOLDEN = (
    BACKEND.parent
    / "calricula_pwa_demo/src/lib/compliance/fixtures"
    / "python-compliance-service.golden.json"
)


@pytest.mark.parametrize(
    ("source", "key"),
    [
        ("app/services/compliance_service.py", "sourceSha256"),
        ("tests/test_compliance_service.py", "sourceTestsSha256"),
    ],
)
def test_pwa_golden_provenance(source, key):
    if not GOLDEN.exists():
        pytest.skip("PWA golden fixture absent from backend-only checkout")
    provenance = json.loads(GOLDEN.read_text(encoding="utf-8"))["provenance"]
    assert hashlib.sha256((BACKEND / source).read_bytes()).hexdigest() == provenance[key], (
        "Confirm lines 67-130 of compliance_service.py still compute the same hours, "
        "rerun calricula_pwa_demo's golden-parity test, then update both hashes in the fixture."
    )
