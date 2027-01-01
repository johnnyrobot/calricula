"""The public course page is served without a login, from text that faculty write.

`_generate_public_html` must return a page, and every piece of course text in it must
be HTML-escaped. For a long time it did neither: a local variable named `html` hid the
`html` module from the function's own escaping helper, so every call raised NameError.
"""

from app.api.routes.export import _generate_public_html

ATTACK = '<script>alert("x")</script>'
ESCAPED = "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;"


def _course(**overrides) -> dict:
    data = {
        "courseCode": "MATH 101",
        "title": "College Algebra",
        "department": {"name": "Mathematics"},
        "status": "Approved",
        "description": "Functions and graphs.",
        "units": {"value": 4, "isVariable": False, "minimum": None, "maximum": None},
        "hours": {"lecture": 72, "lab": 0},
        "transferability": {"uc": True, "csu": True},
        "ccn": {"isAligned": True, "number": "MATH C1000"},
        "prerequisites": [{"course": "MATH 100"}],
        "corequisites": [{"description": "Concurrent lab"}],
        "studentLearningOutcomes": [{"outcome": "Solve linear equations."}],
        "contentOutline": [{"topic": "Equations", "subtopics": ["Linear", "Quadratic"]}],
        "institution": {"name": "Sample College"},
        "lastUpdated": "2026-01-15T00:00:00",
    }
    data.update(overrides)
    return data


def test_the_public_page_is_generated():
    page = _generate_public_html(_course())

    assert page.startswith("<!DOCTYPE html>")
    assert "MATH 101" in page
    assert "Solve linear equations." in page
    assert "CCN: MATH C1000" in page


def test_course_text_is_escaped_everywhere_it_appears():
    page = _generate_public_html(
        _course(
            title=ATTACK,
            description=ATTACK,
            prerequisites=[{"course": ATTACK}],
            corequisites=[{"description": ATTACK}],
            studentLearningOutcomes=[{"outcome": ATTACK}],
            contentOutline=[{"topic": ATTACK, "subtopics": [ATTACK]}],
        )
    )

    assert ATTACK not in page
    assert page.count(ESCAPED) == 8  # the title appears twice: <title> and the heading
