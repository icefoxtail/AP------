import os
import re
import json
import sys
import io
import subprocess
from pathlib import Path

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", line_buffering=True)

EXAMS_DIR = "exams"
OUTPUT_FILE = "db.js"
PRODUCTION_EXAM_ROOTS = {"original", "similar", "types"}
TEXTBOOK_ROOT = "textbooks"
TEXTBOOK_MANIFEST_RELPATH = "data/textbook-source-manifest-v1.json"


# =========================================================
# 0. 공통 유틸
# =========================================================
def compact_text(value):
    return re.sub(r"\s+", "", str(value or "")).strip()


def normalize_slash(path):
    return str(path or "").replace("\\", "/")


def normalize_year(value):
    s = str(value or "").strip()
    s = s.replace("년", "")
    if not s:
        return ""
    if s.isdigit():
        n = int(s)
        if 0 <= n <= 99:
            return 2000 + n
        return n
    return ""


def normalize_grade(value):
    v = compact_text(value)
    grade_map = {
        "고등학교1학년": "고1", "고등1학년": "고1", "고등1": "고1", "고1": "고1",
        "고등학교2학년": "고2", "고등2학년": "고2", "고등2": "고2", "고2": "고2",
        "고등학교3학년": "고3", "고등3학년": "고3", "고등3": "고3", "고3": "고3",
        "중학교1학년": "중1", "중등1학년": "중1", "중등1": "중1", "중1": "중1",
        "중학교2학년": "중2", "중등2학년": "중2", "중등2": "중2", "중2": "중2",
        "중학교3학년": "중3", "중등3학년": "중3", "중등3": "중3", "중3": "중3",
    }
    return grade_map.get(v, str(value or "").strip())


def grade_to_folder(grade):
    return {
        "고1": "high/h1",
        "고2": "high/h2",
        "고3": "high/h3",
        "중1": "middle/m1",
        "중2": "middle/m2",
        "중3": "middle/m3",
    }.get(str(grade or "").strip(), "")


def grade_from_types_relpath(rel_path):
    parts = normalize_slash(rel_path).split("/")
    if len(parts) < 3 or parts[0] != "types":
        return ""

    folder_grade_map = {
        ("high", "h1"): "고1",
        ("high", "h2"): "고2",
        ("high", "h3"): "고3",
        ("middle", "m1"): "중1",
        ("middle", "m2"): "중2",
        ("middle", "m3"): "중3",
    }
    return folder_grade_map.get((parts[1], parts[2]), "")


def normalize_semester(value, filename=""):
    v = compact_text(value)
    if v in ("1", "1학기"):
        return "1"
    if v in ("2", "2학기"):
        return "2"

    stem = os.path.splitext(os.path.basename(filename))[0]
    if "_1학기_" in stem or stem.startswith("1학기_"):
        return "1"
    if "_2학기_" in stem or stem.startswith("2학기_"):
        return "2"
    return ""


def normalize_exam_type(value, filename=""):
    v = compact_text(value).lower()
    if v in ("mid", "middle", "중간", "중간고사"):
        return "mid"
    if v in ("final", "기말", "기말고사"):
        return "final"

    stem = os.path.splitext(os.path.basename(filename))[0]
    if "_중간_" in stem or stem.startswith("중간_"):
        return "mid"
    if "_기말_" in stem or stem.startswith("기말_"):
        return "final"
    return ""


def exam_type_to_folder(exam_type):
    if exam_type == "mid":
        return "mid"
    if exam_type == "final":
        return "final"
    return ""


def semester_exam_folder(semester, exam_type):
    if not semester or not exam_type:
        return ""
    suffix = exam_type_to_folder(exam_type)
    if not suffix:
        return ""
    return f"{semester}{suffix}"


def strip_suffixes(text):
    t = str(text or "").strip()
    if not t:
        return ""
    t = re.sub(r"_(유형\d*|유사\d*|단원평가유사\d*|단원평가\d*|쪽지\d*|확인\d*|심화\d*)$", "", t)
    t = re.sub(r"(유형\d*|유사\d*|단원평가유사\d*|단원평가\d*|쪽지\d*|확인\d*|심화\d*)$", "", t)
    return t.strip("_").strip()


def detect_content_type(filename, raw_subject="", school=""):
    stem = os.path.splitext(os.path.basename(filename))[0]
    subject_raw = str(raw_subject or "").strip()

    if "단원평가유사" in stem or "단원평가" in stem:
        return "단원평가"
    if "쪽지" in stem:
        return "쪽지"
    if "유형" in stem:
        return "유형"
    if "유사" in stem:
        return "유형"

    if subject_raw in ("단원평가", "단원평가유사"):
        return "단원평가"
    if subject_raw == "쪽지":
        return "쪽지"
    if subject_raw in ("유형", "유사", "확인", "심화"):
        return "유형"
    if subject_raw == "기출":
        return "기출"

    if school:
        return "기출"

    return "유형"


def read_text_file(filepath):
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            return f.read()
    except UnicodeDecodeError:
        with open(filepath, "r", encoding="cp949") as f:
            return f.read()


def resolve_project_paths():
    script_dir = Path(__file__).resolve().parent

    if (script_dir / EXAMS_DIR).is_dir():
        archive_dir = script_dir
        exams_path = script_dir / EXAMS_DIR
        output_path = script_dir / OUTPUT_FILE
        return archive_dir, exams_path, output_path

    if (script_dir / "archive" / EXAMS_DIR).is_dir():
        archive_dir = script_dir / "archive"
        exams_path = archive_dir / EXAMS_DIR
        output_path = archive_dir / OUTPUT_FILE
        return archive_dir, exams_path, output_path

    raise FileNotFoundError(
        "exams 폴더를 찾을 수 없습니다. build_db.py는 archive 폴더 또는 AP------ 루트에서 실행하세요."
    )


# =========================================================
# 1. 표준단원 마스터
# =========================================================
def _course(grade, course_code, course_name, aliases, units):
    return {
        "grade": grade,
        "course_code": course_code,
        "course_name": course_name,
        "aliases": aliases,
        "units": units,
    }


COURSE_TABLES = [
    _course("중1", "M1", "중1 수학", ["중1 수학"], [
        {"key": "M1-01", "name": "소인수분해", "order": 1},
        {"key": "M1-02", "name": "정수와 유리수", "order": 2},
        {"key": "M1-03", "name": "문자와 식", "order": 3},
        {"key": "M1-04", "name": "좌표평면과 그래프", "order": 4},
        {"key": "M1-05", "name": "기본도형", "order": 5},
        {"key": "M1-06", "name": "평면도형의 성질", "order": 6},
        {"key": "M1-07", "name": "입체도형의 성질", "order": 7},
        {"key": "M1-08", "name": "자료의 정리와 해석", "order": 8},
    ]),
    _course("중2", "M2", "중2 수학", ["중2 수학"], [
        {"key": "M2-01", "name": "수와 식", "order": 1},
        {"key": "M2-02", "name": "일차부등식", "order": 2},
        {"key": "M2-03", "name": "연립일차방정식", "order": 3},
        {"key": "M2-04", "name": "일차함수와 그래프", "order": 4},
        {"key": "M2-05", "name": "도형의 성질", "order": 5},
        {"key": "M2-06", "name": "도형의 닮음", "order": 6},
        {"key": "M2-07", "name": "피타고라스 정리", "order": 7},
        {"key": "M2-08", "name": "확률", "order": 8},
    ]),
    _course("중3", "M3", "중3 수학", ["중3 수학"], [
        {"key": "M3-01", "name": "실수와 그 계산", "order": 1},
        {"key": "M3-02", "name": "다항식의 곱셈과 인수분해", "order": 2},
        {"key": "M3-03", "name": "이차방정식", "order": 3},
        {"key": "M3-04", "name": "이차함수와 그래프", "order": 4},
        {"key": "M3-05", "name": "삼각비", "order": 5},
        {"key": "M3-06", "name": "원의 성질", "order": 6},
        {"key": "M3-07", "name": "통계", "order": 7},
    ]),

    _course("고1", "H22-C", "공통수학1", ["공통수학1", "공통수학 1"], [
        {"key": "H22-C-01", "name": "다항식의 연산", "order": 1},
        {"key": "H22-C-02", "name": "항등식과 나머지 정리", "order": 2},
        {"key": "H22-C-03", "name": "인수분해", "order": 3},
        {"key": "H22-C-04", "name": "복소수와 이차방정식", "order": 4},
        {"key": "H22-C-05", "name": "이차방정식과 이차함수", "order": 5},
        {"key": "H22-C-06", "name": "여러 가지 방정식과 부등식", "order": 6},
        {"key": "H22-C-07", "name": "합의 법칙과 곱의 법칙", "order": 7},
        {"key": "H22-C-08", "name": "순열과 조합", "order": 8},
        {"key": "H22-C-09", "name": "행렬과 그 연산", "order": 9},
    ]),
    _course("고1", "H22-C2", "공통수학2", ["공통수학2", "공통수학 2"], [
        {"key": "H22-C2-01", "name": "평면좌표", "order": 1},
        {"key": "H22-C2-02", "name": "직선의 방정식", "order": 2},
        {"key": "H22-C2-03", "name": "원의 방정식", "order": 3},
        {"key": "H22-C2-04", "name": "도형의 이동", "order": 4},
        {"key": "H22-C2-05", "name": "집합", "order": 5},
        {"key": "H22-C2-06", "name": "명제", "order": 6},
        {"key": "H22-C2-07", "name": "함수", "order": 7},
        {"key": "H22-C2-08", "name": "유리함수", "order": 8},
        {"key": "H22-C2-09", "name": "무리함수", "order": 9},
    ]),
    _course("고2", "H22-A", "대수", ["대수"], [
        {"key": "H22-A-01", "name": "지수와 로그", "order": 1},
        {"key": "H22-A-02", "name": "지수함수", "order": 2},
        {"key": "H22-A-03", "name": "로그함수", "order": 3},
        {"key": "H22-A-04", "name": "삼각함수", "order": 4},
        {"key": "H22-A-05", "name": "사인법칙과 코사인법칙", "order": 5},
        {"key": "H22-A-06", "name": "등차수열과 등비수열", "order": 6},
        {"key": "H22-A-07", "name": "수열의 합", "order": 7},
        {"key": "H22-A-08", "name": "수학적 귀납법", "order": 8},
    ]),
    _course("고3", "H22-M1", "미적분I", ["미적분I", "미적분Ⅰ", "미적분 1"], [
        {"key": "H22-M1-01", "name": "함수의 극한", "order": 1},
        {"key": "H22-M1-02", "name": "함수의 연속", "order": 2},
        {"key": "H22-M1-03", "name": "미분계수", "order": 3},
        {"key": "H22-M1-04", "name": "도함수", "order": 4},
        {"key": "H22-M1-05", "name": "도함수의 활용", "order": 5},
        {"key": "H22-M1-06", "name": "부정적분", "order": 6},
        {"key": "H22-M1-07", "name": "정적분", "order": 7},
        {"key": "H22-M1-08", "name": "정적분의 활용", "order": 8},
    ]),
    _course("고3", "H22-M2", "미적분II", ["미적분II", "미적분Ⅱ", "미적분 2"], [
        {"key": "H22-M2-01", "name": "수열의 극한", "order": 1},
        {"key": "H22-M2-02", "name": "급수", "order": 2},
        {"key": "H22-M2-03", "name": "지수함수와 로그함수의 미분", "order": 3},
        {"key": "H22-M2-04", "name": "삼각함수의 미분", "order": 4},
        {"key": "H22-M2-05", "name": "여러 가지 미분법", "order": 5},
        {"key": "H22-M2-06", "name": "도함수의 활용", "order": 6},
        {"key": "H22-M2-07", "name": "여러 가지 적분법", "order": 7},
        {"key": "H22-M2-08", "name": "정적분의 활용", "order": 8},
    ]),
    _course("고2", "H22-PS", "확률과 통계", ["확률과 통계", "확률과통계"], [
        {"key": "H22-PS-01", "name": "순열과 조합", "order": 1},
        {"key": "H22-PS-02", "name": "이항정리", "order": 2},
        {"key": "H22-PS-03", "name": "확률의 뜻과 활용", "order": 3},
        {"key": "H22-PS-04", "name": "조건부확률", "order": 4},
        {"key": "H22-PS-05", "name": "확률분포", "order": 5},
        {"key": "H22-PS-06", "name": "통계적 추정", "order": 6},
    ]),
    _course("고3", "H22-GE", "기하", ["기하"], [
        {"key": "H22-GE-01", "name": "이차곡선", "order": 1},
        {"key": "H22-GE-02", "name": "이차곡선의 접선", "order": 2},
        {"key": "H22-GE-03", "name": "공간도형", "order": 3},
        {"key": "H22-GE-04", "name": "공간좌표", "order": 4},
        {"key": "H22-GE-05", "name": "벡터의 연산", "order": 5},
        {"key": "H22-GE-06", "name": "벡터의 성분", "order": 6},
        {"key": "H22-GE-07", "name": "벡터의 내적", "order": 7},
        {"key": "H22-GE-08", "name": "도형의 방정식", "order": 8},
    ]),

    _course("고1", "H15-SA", "수학(상)", ["수학(상)", "수학상", "수학 상"], [
        {"key": "H15-SA-01", "name": "다항식의 연산", "order": 1},
        {"key": "H15-SA-02", "name": "항등식과 나머지정리", "order": 2},
        {"key": "H15-SA-03", "name": "인수분해", "order": 3},
        {"key": "H15-SA-04", "name": "복소수", "order": 4},
        {"key": "H15-SA-05", "name": "이차방정식", "order": 5},
        {"key": "H15-SA-06", "name": "이차방정식의 근과 계수", "order": 6},
        {"key": "H15-SA-07", "name": "여러 가지 방정식", "order": 7},
        {"key": "H15-SA-08", "name": "여러 가지 부등식", "order": 8},
        {"key": "H15-SA-09", "name": "평면좌표", "order": 9},
        {"key": "H15-SA-10", "name": "직선의 방정식", "order": 10},
        {"key": "H15-SA-11", "name": "원의 방정식", "order": 11},
        {"key": "H15-SA-12", "name": "도형의 이동", "order": 12},
    ]),
    _course("고1", "H15-SB", "수학(하)", ["수학(하)", "수학하", "수학 하"], [
        {"key": "H15-SB-01", "name": "집합", "order": 1},
        {"key": "H15-SB-02", "name": "명제", "order": 2},
        {"key": "H15-SB-03", "name": "함수", "order": 3},
        {"key": "H15-SB-04", "name": "유리함수", "order": 4},
        {"key": "H15-SB-05", "name": "무리함수", "order": 5},
        {"key": "H15-SB-06", "name": "경우의 수", "order": 6},
        {"key": "H15-SB-07", "name": "순열", "order": 7},
        {"key": "H15-SB-08", "name": "조합", "order": 8},
    ]),
    _course("고2", "H15-M1", "수학I", ["수학I", "수학 I", "수학Ⅰ"], [
        {"key": "H15-M1-01", "name": "지수의 뜻과 성질", "order": 1},
        {"key": "H15-M1-02", "name": "로그의 뜻과 성질", "order": 2},
        {"key": "H15-M1-03", "name": "지수함수", "order": 3},
        {"key": "H15-M1-04", "name": "로그함수", "order": 4},
        {"key": "H15-M1-05", "name": "삼각함수의 뜻과 값", "order": 5},
        {"key": "H15-M1-06", "name": "삼각함수의 그래프", "order": 6},
        {"key": "H15-M1-07", "name": "삼각방정식과 삼각부등식", "order": 7},
        {"key": "H15-M1-08", "name": "등차수열", "order": 8},
        {"key": "H15-M1-09", "name": "등비수열", "order": 9},
        {"key": "H15-M1-10", "name": "수열의 합", "order": 10},
        {"key": "H15-M1-11", "name": "수학적 귀납법", "order": 11},
    ]),
    _course("고3", "H15-M2", "수학II", ["수학II", "수학 II", "수학Ⅱ"], [
        {"key": "H15-M2-01", "name": "함수의 극한", "order": 1},
        {"key": "H15-M2-02", "name": "함수의 연속", "order": 2},
        {"key": "H15-M2-03", "name": "미분계수", "order": 3},
        {"key": "H15-M2-04", "name": "도함수", "order": 4},
        {"key": "H15-M2-05", "name": "접선의 방정식", "order": 5},
        {"key": "H15-M2-06", "name": "도함수의 활용", "order": 6},
        {"key": "H15-M2-07", "name": "부정적분", "order": 7},
        {"key": "H15-M2-08", "name": "정적분", "order": 8},
        {"key": "H15-M2-09", "name": "적분의 활용", "order": 9},
    ]),
    _course("고3", "H15-CALC", "미적분", ["미적분"], [
        {"key": "H15-CALC-01", "name": "수열의 극한", "order": 1},
        {"key": "H15-CALC-02", "name": "급수", "order": 2},
        {"key": "H15-CALC-03", "name": "지수함수와 로그함수의 미분", "order": 3},
        {"key": "H15-CALC-04", "name": "삼각함수의 미분", "order": 4},
        {"key": "H15-CALC-05", "name": "여러 가지 미분법", "order": 5},
        {"key": "H15-CALC-06", "name": "도함수의 활용", "order": 6},
        {"key": "H15-CALC-07", "name": "여러 가지 적분법", "order": 7},
        {"key": "H15-CALC-08", "name": "정적분의 활용", "order": 8},
    ]),
    _course("고2", "H15-PS", "확률과 통계", ["확률과 통계", "확률과통계"], [
        {"key": "H15-PS-01", "name": "순열과 조합", "order": 1},
        {"key": "H15-PS-02", "name": "이항정리", "order": 2},
        {"key": "H15-PS-03", "name": "확률의 뜻과 활용", "order": 3},
        {"key": "H15-PS-04", "name": "조건부확률", "order": 4},
        {"key": "H15-PS-05", "name": "확률분포", "order": 5},
        {"key": "H15-PS-06", "name": "통계적 추정", "order": 6},
    ]),
    _course("고3", "H15-GV", "기하와 벡터", ["기하와 벡터", "기하와벡터"], [
        {"key": "H15-GV-01", "name": "포물선", "order": 1},
        {"key": "H15-GV-02", "name": "타원", "order": 2},
        {"key": "H15-GV-03", "name": "쌍곡선", "order": 3},
        {"key": "H15-GV-04", "name": "이차곡선과 직선", "order": 4},
        {"key": "H15-GV-05", "name": "벡터의 연산", "order": 5},
        {"key": "H15-GV-06", "name": "평면벡터의 성분과 내적", "order": 6},
        {"key": "H15-GV-07", "name": "직선과 원의 방정식", "order": 7},
        {"key": "H15-GV-08", "name": "공간도형", "order": 8},
        {"key": "H15-GV-09", "name": "공간좌표", "order": 9},
    ]),
]

UNIT_BY_KEY = {}
COURSE_BY_ALIAS = {}
UNITS_BY_COURSE_CODE = {}
UNITS_BY_GRADE = {}

for course in COURSE_TABLES:
    UNITS_BY_GRADE.setdefault(course["grade"], [])
    UNITS_BY_COURSE_CODE.setdefault(course["course_code"], [])
    COURSE_BY_ALIAS[compact_text(course["course_name"])] = course
    for alias in course["aliases"]:
        COURSE_BY_ALIAS[compact_text(alias)] = course

    for unit in course["units"]:
        meta = {
            "key": unit["key"],
            "name": unit["name"],
            "order": unit["order"],
            "grade": course["grade"],
            "course_code": course["course_code"],
            "course_name": course["course_name"],
        }
        UNIT_BY_KEY[unit["key"]] = meta
        UNITS_BY_COURSE_CODE[course["course_code"]].append(meta)
        UNITS_BY_GRADE[course["grade"]].append(meta)


# =========================================================
# 2. 파일명 파서
# =========================================================
def parse_standard_exam_filename(filename):
    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = stem.split("_")
    if len(parts) < 2:
        return None

    year_raw = parts[0]
    if not re.fullmatch(r"\d{2,4}", year_raw):
        return None

    school = parts[1].strip()
    year = normalize_year(year_raw)
    grade = ""
    semester = ""
    exam_type = ""
    subject_parts = []

    grade_pattern = re.compile(r"[중고][123]")

    for p in parts[2:]:
        gm = grade_pattern.search(p)
        if gm:
            grade = normalize_grade(gm.group())
        elif "학기" in p:
            semester = normalize_semester(p, base)
        elif "중간" in p:
            exam_type = "mid"
        elif "기말" in p:
            exam_type = "final"
        elif p == "2차":
            # Second semester-1 school assessment is the final exam, not a subject.
            exam_type = "final"
        elif p not in ("기출",):
            subject_parts.append(p)

    raw_subject = "_".join([x for x in subject_parts if x]).strip("_")
    content_type = detect_content_type(base, raw_subject, school)

    subject = ""
    topic = ""

    if content_type == "기출":
        subject = "" if raw_subject in ("", "기출") else raw_subject
    elif content_type == "단원평가":
        topic = "단원평가"
    elif content_type == "쪽지":
        topic = "쪽지"
    elif content_type == "유형":
        topic = strip_suffixes(raw_subject)

    return {
        "file": base,
        "school": school,
        "topic": topic,
        "grade": grade,
        "year": year,
        "semester": semester or normalize_semester("", base),
        "examType": exam_type or normalize_exam_type("", base),
        "subject": subject,
        "contentType": content_type,
    }


def parse_unit_type_filename(filename):
    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = stem.split("_")
    if len(parts) < 3:
        return None
    if not re.fullmatch(r"[중고][123]", parts[1]):
        return None

    topic = strip_suffixes(parts[0])
    grade = normalize_grade(parts[1])
    tail = "_".join(parts[2:]).strip()

    content_type = "유형"
    if "단원평가" in tail:
        content_type = "단원평가"
    elif "쪽지" in tail:
        content_type = "쪽지"

    return {
        "file": base,
        "school": "",
        "topic": topic,
        "grade": grade,
        "year": "",
        "semester": "",
        "examType": "",
        "subject": "",
        "contentType": content_type,
    }


def parse_eval_type_filename(filename):
    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = stem.split("_")
    if len(parts) < 4:
        return None
    if parts[0] not in ("1학기", "2학기"):
        return None
    if not re.fullmatch(r"[중고][123]", parts[2]):
        return None

    semester = normalize_semester(parts[0], base)
    eval_name = parts[1].strip()
    grade = normalize_grade(parts[2].strip())
    tail = "_".join(parts[3:]).strip()

    content_type = "유형"
    if "단원평가" in tail:
        content_type = "단원평가"
    elif "쪽지" in tail:
        content_type = "쪽지"

    exam_type = ""
    if "중간" in eval_name:
        exam_type = "mid"
    elif "기말" in eval_name:
        exam_type = "final"

    return {
        "file": base,
        "school": "",
        "topic": eval_name,
        "grade": grade,
        "year": "",
        "semester": semester,
        "examType": exam_type,
        "subject": "",
        "contentType": content_type,
    }


def parse_named_term_grade_filename(filename):
    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = stem.split("_")
    if len(parts) < 5:
        return None
    if parts[1] not in ("1학기", "2학기"):
        return None
    if parts[2] not in ("중간", "기말", "중간고사", "기말고사", "중간평가", "기말평가"):
        return None
    if not re.fullmatch(r"[중고][123]", parts[3]):
        return None

    school = parts[0].strip()
    semester = normalize_semester(parts[1], base)
    exam_type = normalize_exam_type(parts[2], base)
    grade = normalize_grade(parts[3].strip())
    topic = strip_suffixes("_".join(parts[4:]).strip("_"))

    content_type = "유형"
    if "단원평가" in stem:
        content_type = "단원평가"
    elif "쪽지" in stem:
        content_type = "쪽지"

    return {
        "file": base,
        "school": school,
        "topic": topic,
        "grade": grade,
        "year": "",
        "semester": semester,
        "examType": exam_type,
        "subject": "",
        "contentType": content_type,
    }


def parse_publisher_unit_type_filename(filename):
    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = stem.split("_")

    if len(parts) < 5:
        return None

    publisher = parts[0].strip()
    course_name = parts[1].strip()

    if publisher not in ("비상",):
        return None

    grade_idx = -1
    for i, p in enumerate(parts):
        if re.fullmatch(r"[중고][123]", p.strip()):
            grade_idx = i
            break

    if grade_idx == -1 or grade_idx < 3:
        return None

    grade = normalize_grade(parts[grade_idx].strip())
    tail = "_".join(parts[grade_idx + 1:]).strip()

    if "확인" in tail:
        suffix = "유형확인"
        content_type = "유형"
    elif "심화" in tail:
        suffix = "유형심화"
        content_type = "유형"
    elif "단원평가" in tail:
        suffix = "단원평가"
        content_type = "단원평가"
    elif "쪽지" in tail:
        suffix = "쪽지"
        content_type = "쪽지"
    else:
        return None

    middle = parts[2:grade_idx]
    unit_topic = middle[0].strip() if middle else ""
    source_scope = "_".join(middle[1:]).strip("_") if len(middle) >= 2 else ""

    topic_parts = [publisher]
    if unit_topic:
        topic_parts.append(unit_topic)
    if source_scope:
        topic_parts.append(source_scope)
    topic_parts.append(suffix)

    return {
        "file": base,
        "school": publisher,
        "topic": "_".join(topic_parts),
        "grade": grade,
        "year": "",
        "semester": "",
        "examType": "",
        "subject": course_name,
        "contentType": content_type,
    }


def parse_apmath_legacy_filename(filename):
    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = stem.split("_")
    if len(parts) < 3:
        return None

    if not re.fullmatch(r"\d{2,4}", parts[0]):
        return None
    if parts[1] != "AP수학":
        return None

    year = normalize_year(parts[0])
    school = "AP수학"
    semester = normalize_semester("", base)
    exam_type = normalize_exam_type("", base)
    grade = ""
    tail = []

    for p in parts[2:]:
        gm = re.search(r"[중고][123]", p)
        if gm:
            grade = normalize_grade(gm.group())
        elif "학기" in p:
            semester = normalize_semester(p, base)
        elif "중간" in p or "기말" in p:
            continue
        else:
            tail.append(p)

    raw_subject = "_".join(tail).strip("_")
    content_type = detect_content_type(base, raw_subject, school)
    topic = "중간평가" if "중간평가" in stem else strip_suffixes(raw_subject)

    return {
        "file": base,
        "school": school,
        "topic": topic,
        "grade": grade,
        "year": year,
        "semester": semester,
        "examType": exam_type,
        "subject": "",
        "contentType": content_type,
    }


def parse_rpm_filename(filename):
    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = stem.split("_")
    if len(parts) < 3:
        return None

    if not re.fullmatch(r"\d{2,4}", parts[0]):
        return None
    if parts[1] != "RPM":
        return None

    year = normalize_year(parts[0])
    school = "RPM"
    semester = normalize_semester("", base)
    exam_type = normalize_exam_type("", base)
    grade = ""
    tail = []

    for p in parts[2:]:
        gm = re.search(r"[중고][123]", p)
        if gm:
            grade = normalize_grade(gm.group())
        elif "학기" in p:
            semester = normalize_semester(p, base)
        elif "중간" in p or "기말" in p:
            continue
        else:
            tail.append(p)

    return {
        "file": base,
        "school": school,
        "topic": strip_suffixes("_".join(tail).strip("_")),
        "grade": grade,
        "year": year,
        "semester": semester,
        "examType": exam_type,
        "subject": "",
        "contentType": "유형",
    }


def parse_types_folder_filename(filename, rel_path):
    grade = grade_from_types_relpath(rel_path)
    if not grade:
        return None

    base = os.path.basename(filename)
    stem = os.path.splitext(base)[0]
    parts = [p.strip() for p in stem.split("_") if p.strip()]
    if not parts:
        return None

    grade_pattern = re.compile(r"^[중고][123]$")
    semester = ""
    exam_type = normalize_exam_type("", base)
    school = ""
    subject = ""
    topic_parts = []

    if parts[0] in ("RPM", "비상"):
        school = parts[0]
        if len(parts) >= 2:
            subject = parts[1]
        topic_parts = parts[2:]
    else:
        topic_parts = parts[:]

    filtered_topic_parts = []
    for part in topic_parts:
        if grade_pattern.fullmatch(part):
            continue
        if part == grade:
            continue
        if re.fullmatch(r"\d+", part):
            continue
        if part in ("중간대비", "기말대비"):
            continue
        if re.fullmatch(r"[12]학기", part):
            semester = normalize_semester(part, base)
            continue
        if re.fullmatch(r"[12]단원", part):
            continue
        if re.fullmatch(r"(중간|기말)대비\d*", part):
            if "중간" in part:
                exam_type = "mid"
            elif "기말" in part:
                exam_type = "final"
            continue
        filtered_topic_parts.append(part)

    topic = strip_suffixes("_".join(filtered_topic_parts).strip("_"))
    if not topic:
        topic = strip_suffixes(stem)

    return {
        "file": base,
        "school": school,
        "topic": topic,
        "grade": grade,
        "year": "",
        "semester": semester,
        "examType": exam_type,
        "subject": subject,
        "contentType": "유형",
    }


def parse_textbook_similar_filename(base, folder, manifest):
    # A chapter title can itself contain "단원평가". Only the trailing marker
    # identifies the similar round, including a separate supplemental paper.
    match = re.fullmatch(
        r"([^_/]+)_([^_/]+)_[^_/]+(?:_[^_/]+)+_(고[123])(?:_보충)?_유사[123]?\.js",
        base,
    )
    if not match:
        return None
    publisher, course, grade = match.groups()
    if folder != f"similar/{grade_to_folder(grade)}/교과서":
        return None
    publisher = {"동아": "동아출판", "비상": "비상교육"}.get(publisher, publisher)
    cfg = manifest["folders"].get(f"{publisher}_{course}")
    if not cfg or cfg["grade"] != grade:
        return None
    return {
        "file": base,
        "school": cfg["publisher"],
        "topic": Path(base).stem,
        "grade": grade,
        "year": "",
        "semester": "",
        "examType": "textbook",
        "subject": cfg["subject"],
        "contentType": "교과서 유사",
    }


def parse_filename(filename, rel_path="", textbook_manifest=None):
    base = os.path.basename(filename)
    folder, _, leaf = normalize_slash(rel_path).rpartition("/")
    if re.fullmatch(r"similar/high/h[123]/교과서", folder):
        if leaf != base:
            return None
        if textbook_manifest is None:
            textbook_manifest = load_textbook_manifest(Path(__file__).resolve().parent)
        return parse_textbook_similar_filename(base, folder, textbook_manifest)
    for parser in (
        parse_eval_type_filename,
        parse_unit_type_filename,
        parse_named_term_grade_filename,
        parse_apmath_legacy_filename,
        parse_rpm_filename,
        parse_publisher_unit_type_filename,
        parse_standard_exam_filename,
    ):
        meta = parser(base)
        if meta:
            return meta
    if rel_path:
        return parse_types_folder_filename(base, rel_path)
    return None


# =========================================================
# 3. JS 문항 데이터 추출
# =========================================================
def find_matching_bracket(text, start_idx, open_char="[", close_char="]"):
    depth = 0
    in_single = in_double = in_backtick = False
    in_line_comment = in_block_comment = False
    escape = False

    for i in range(start_idx, len(text)):
        ch = text[i]
        nxt = text[i + 1] if i + 1 < len(text) else ""

        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
            continue
        if in_single:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == "'":
                in_single = False
            continue
        if in_double:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                in_double = False
            continue
        if in_backtick:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == "`":
                in_backtick = False
            continue

        if ch == "/" and nxt == "/":
            in_line_comment = True
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            continue
        if ch == "'":
            in_single = True
            continue
        if ch == '"':
            in_double = True
            continue
        if ch == "`":
            in_backtick = True
            continue

        if ch == open_char:
            depth += 1
        elif ch == close_char:
            depth -= 1
            if depth == 0:
                return i

    return -1


EXAM_DATA_SUBJECT_TITLE_SUFFIXES = (
    "확률과 통계", "확률과통계", "공통수학1", "공통수학2",
    "수학Ⅰ", "수학Ⅱ", "수학I", "수학II", "미적분Ⅰ", "미적분II",
    "미적분", "대수", "기하", "수학",
)


def extract_exam_data_subject(filepath):
    try:
        text = read_text_file(filepath)
    except Exception:
        return ""

    assignments = list(re.finditer(r"\bwindow\.examData\s*=\s*\{", text))
    if len(assignments) != 1:
        return ""
    object_start = text.find("{", assignments[0].start())
    object_end = find_matching_bracket(text, object_start, "{", "}")
    if object_end == -1:
        return ""
    try:
        exam_data = json.loads(text[object_start:object_end + 1])
    except (TypeError, ValueError):
        return ""
    if not isinstance(exam_data, dict):
        return ""

    explicit_subject = exam_data.get("subject")
    if isinstance(explicit_subject, str) and explicit_subject.strip():
        return explicit_subject.strip()

    title = exam_data.get("title")
    if not isinstance(title, str):
        return ""
    title = title.strip()
    matches = [
        subject for subject in EXAM_DATA_SUBJECT_TITLE_SUFFIXES
        if title.endswith("_" + subject)
    ]
    return matches[0] if len(matches) == 1 else ""


# Explicitly identified H15 first-semester originals with legacy bare "_기출"
# filenames. Contemporary high1 records use "수학(상)"; never assume a subject
# for other unknown sources or silently weaken the index metadata gate.
LEGACY_SOURCE_SUBJECTS = {
    "original/high/h1/1final/19_매산고_1학기_기말_고1_기출.js": "수학(상)",
    "original/high/h1/1mid/21_강남여고_1학기_중간_고1_기출.js": "수학(상)",
}


def parse_source_metadata(filename, rel_path, filepath, textbook_manifest=None):
    meta = parse_filename(filename, rel_path, textbook_manifest)
    if meta and not str(meta.get("subject", "") or "").strip():
        subject = extract_exam_data_subject(filepath) or LEGACY_SOURCE_SUBJECTS.get(
            normalize_slash(rel_path), ""
        )
        if subject:
            meta["subject"] = subject
    return meta


def count_top_level_objects_in_array(array_text):
    # 최상위 배열 요소 개수를 센다. 요소는 객체 리터럴 `{...}`일 수도,
    # `q(...)` 같은 헬퍼 함수 호출일 수도 있으므로 콤마 구분자로 계수한다.
    depth_brace = 0
    depth_bracket = 0
    depth_paren = 0
    commas = 0
    has_content = False

    in_single = in_double = in_backtick = False
    in_line_comment = in_block_comment = False
    escape = False

    for i, ch in enumerate(array_text):
        nxt = array_text[i + 1] if i + 1 < len(array_text) else ""

        if in_line_comment:
            if ch == "\n":
                in_line_comment = False
            continue
        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
            continue
        if in_single:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == "'":
                in_single = False
            continue
        if in_double:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == '"':
                in_double = False
            continue
        if in_backtick:
            if escape:
                escape = False
            elif ch == "\\":
                escape = True
            elif ch == "`":
                in_backtick = False
            continue

        if ch == "/" and nxt == "/":
            in_line_comment = True
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            continue
        if ch == "'":
            in_single = True
            if depth_bracket >= 1:
                has_content = True
            continue
        if ch == '"':
            in_double = True
            if depth_bracket >= 1:
                has_content = True
            continue
        if ch == "`":
            in_backtick = True
            if depth_bracket >= 1:
                has_content = True
            continue

        if ch == "[":
            depth_bracket += 1
            continue
        if ch == "]":
            depth_bracket -= 1
            continue
        if ch == "{":
            depth_brace += 1
            if depth_bracket >= 1:
                has_content = True
            continue
        if ch == "}":
            depth_brace -= 1
            continue
        if ch == "(":
            depth_paren += 1
            if depth_bracket >= 1:
                has_content = True
            continue
        if ch == ")":
            depth_paren -= 1
            continue

        if ch == "," and depth_bracket == 1 and depth_brace == 0 and depth_paren == 0:
            commas += 1
            continue

        if depth_bracket >= 1 and not ch.isspace():
            has_content = True

    if not has_content:
        return 0
    return commas + 1


def extract_question_array_text(text):
    markers = ["window.questionBank", "window.문항데이터", "questionBank"]
    start = -1

    # Resolve only the exact runtime alias used by reviewed examData sources.
    # The existing examData fallback still enforces unique object/field checks.
    # Count assignments anywhere in the source so a same-line or multiline
    # later overwrite cannot be mistaken for the single supported alias.
    question_bank_assignments = list(re.finditer(
        r"\bwindow\.questionBank[ \t\r\n]*=",
        text,
    ))
    exam_data_question_aliases = list(re.finditer(
        r"(?m)^[ \t]*window\.questionBank[ \t]*=[ \t]*window\.examData\.questions[ \t]*;",
        text,
    ))
    recognized_exam_data_alias = (
        len(question_bank_assignments) == 1
        and len(exam_data_question_aliases) == 1
    )

    if not recognized_exam_data_alias:
        for marker in markers:
            idx = text.find(marker)
            if idx != -1:
                start = idx
                break

    if start == -1:
        assignments = list(re.finditer(r"\bwindow\.examData\s*=\s*\{", text))
        if len(assignments) != 1:
            return ""

        object_start = text.find("{", assignments[0].start())
        object_end = find_matching_bracket(text, object_start, "{", "}")
        if object_end == -1:
            return ""

        exam_data = text[object_start:object_end + 1]
        question_fields = list(re.finditer(
            r"(?:(['\"])questions\1|(?<![\w$'\"])questions)\s*:\s*\[",
            exam_data,
        ))
        if len(question_fields) != 1:
            return ""

        array_start = exam_data.find("[", question_fields[0].start())
        array_end = find_matching_bracket(exam_data, array_start, "[", "]")
        if array_end == -1:
            return ""
        return exam_data[array_start:array_end + 1]

    array_start = text.find("[", start)
    if array_start == -1:
        return ""

    array_end = find_matching_bracket(text, array_start, "[", "]")
    if array_end == -1:
        return ""

    return text[array_start:array_end + 1]


def extract_qcount_from_js(filepath):
    try:
        text = read_text_file(filepath)
    except Exception:
        return 0

    array_text = extract_question_array_text(text)
    if not array_text:
        return 0

    count = count_top_level_objects_in_array(array_text)
    # Some legacy production files remove a question after the literal array
    # is declared. Account for the deterministic id-based filter so qCount
    # matches the runtime questionBank length rather than the static literal.
    removed_ids = set(re.findall(
        r"(?:window\.)?questionBank\s*=\s*(?:window\.)?questionBank\.filter\(\s*\(\s*question\s*\)\s*=>\s*question\.id\s*!==\s*(\d+)",
        text,
    ))
    return max(0, count - len(removed_ids))


def has_explicit_question_count(filepath, count):
    """Only a complete literal bank with distinct registered-format UIDs proves a count."""
    text = read_text_file(filepath)
    match = re.search(r"\bwindow\.questionBank\s*=\s*", text)
    if not match or not count:
        return False
    try:
        bank, end = json.JSONDecoder().raw_decode(text, match.end())
    except ValueError:
        return False
    if not isinstance(bank, list) or len(bank) != count or text[end:].strip() not in ("", ";"):
        return False
    uids = [q.get("questionUid") for q in bank if isinstance(q, dict)]
    return (len(uids) == count
            and all(isinstance(uid, str) and re.fullmatch(r"qid_v1_[a-f0-9]{64}", uid) for uid in uids)
            and len(set(uids)) == count)


def has_runtime_question_filter(filepath):
    try:
        text = read_text_file(filepath)
    except Exception:
        return False
    return bool(re.search(
        r"(?:window\.)?questionBank\s*=\s*(?:window\.)?questionBank\.filter\(\s*\(\s*question\s*\)\s*=>\s*question\.id\s*!==\s*\d+",
        text,
    ))


def extract_standard_unit_keys(text):
    keys = []
    seen = set()
    patterns = [
        r"standardUnitKey\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
        r"[\"'`]standardUnitKey[\"'`]\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
    ]

    for pattern in patterns:
        for raw in re.findall(pattern, text):
            key = raw.strip()
            if not key or key.startswith("RAW-"):
                continue
            if key in UNIT_BY_KEY and key not in seen:
                seen.add(key)
                keys.append(key)

    return keys


def extract_literal_unit_keys(text):
    # q(...)/u[...] 같은 헬퍼 포맷은 단원키를 `standardUnitKey:"..."` 형태가 아니라
    # 위치 인자 리터럴("H15-M2-01" 등)로 담는다. 텍스트에 등장하는 리터럴 중
    # UNIT_BY_KEY에 존재하는 키만 추출한다.
    keys = []
    seen = set()
    for raw in re.findall(r"[\"'`]([A-Za-z0-9]+(?:-[A-Za-z0-9]+)+)[\"'`]", text):
        key = raw.strip()
        if key in UNIT_BY_KEY and key not in seen:
            seen.add(key)
            keys.append(key)
    return keys


def extract_course_units_from_course_codes(text):
    units = []
    seen = set()
    patterns = [
        r"standardUnitKey\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
        r"[\"'`]standardUnitKey[\"'`]\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
    ]

    for pattern in patterns:
        for raw in re.findall(pattern, text):
            course_units = UNITS_BY_COURSE_CODE.get(raw.strip())
            if not course_units:
                continue
            for unit in course_units:
                if unit["key"] not in seen:
                    seen.add(unit["key"])
                    units.append(unit)

    return units


def extract_standard_course_names(text):
    names = []
    seen = set()
    patterns = [
        r"standardCourse\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
        r"[\"'`]standardCourse[\"'`]\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
    ]

    for pattern in patterns:
        for raw in re.findall(pattern, text):
            name = raw.strip()
            key = compact_text(name)
            if key and key not in seen:
                seen.add(key)
                names.append(name)

    return names


def extract_standard_unit_names(text):
    names = []
    seen = set()
    patterns = [
        r"standardUnit\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
        r"[\"'`]standardUnit[\"'`]\s*:\s*[\"'`]([^\"'`]+)[\"'`]",
    ]

    for pattern in patterns:
        for raw in re.findall(pattern, text):
            name = raw.strip()
            key = compact_text(name)
            if key and key not in seen:
                seen.add(key)
                names.append(name)

    return names


# =========================================================
# 4. range/courseRanges 구성
# =========================================================
def make_empty_range(reason="unresolved"):
    return {
        "rangeStartUnitKey": "",
        "rangeStartUnit": "",
        "rangeStartUnitOrder": 999,
        "rangeEndUnitKey": "",
        "rangeEndUnit": "",
        "rangeEndUnitOrder": 999,
        "courseRanges": [],
        "primaryStandardCourse": "",
        "_rangeReason": reason,
    }


def dedupe_units(units):
    result = []
    seen = set()
    for u in units:
        if not u:
            continue
        if u["key"] in seen:
            continue
        seen.add(u["key"])
        result.append(u)
    return result


def build_course_ranges_from_units(units):
    grouped = {}
    for unit in units:
        grouped.setdefault(unit["course_code"], []).append(unit)

    ranges = []
    for _, arr in grouped.items():
        arr = sorted(arr, key=lambda x: x["order"])
        s = arr[0]
        e = arr[-1]
        ranges.append({
            "standardCourse": s["course_name"],
            "courseCode": s["course_code"],
            "rangeStartUnitKey": s["key"],
            "rangeStartUnit": s["name"],
            "rangeStartUnitOrder": s["order"],
            "rangeEndUnitKey": e["key"],
            "rangeEndUnit": e["name"],
            "rangeEndUnitOrder": e["order"],
        })

    ranges.sort(key=lambda x: (x["standardCourse"], x["rangeStartUnitOrder"], x["rangeEndUnitOrder"]))
    return ranges


def build_range_payload(units, reason, meta):
    units = dedupe_units(units)
    if not units:
        return make_empty_range(reason)

    course_ranges = build_course_ranges_from_units(units)

    if meta.get("grade", "").startswith("중") or len(course_ranges) == 1:
        cr = course_ranges[0]
        return {
            "rangeStartUnitKey": cr["rangeStartUnitKey"],
            "rangeStartUnit": cr["rangeStartUnit"],
            "rangeStartUnitOrder": cr["rangeStartUnitOrder"],
            "rangeEndUnitKey": cr["rangeEndUnitKey"],
            "rangeEndUnit": cr["rangeEndUnit"],
            "rangeEndUnitOrder": cr["rangeEndUnitOrder"],
            "courseRanges": course_ranges,
            "primaryStandardCourse": cr["standardCourse"],
            "_rangeReason": reason,
        }

    return {
        "rangeStartUnitKey": "",
        "rangeStartUnit": "",
        "rangeStartUnitOrder": 999,
        "rangeEndUnitKey": "",
        "rangeEndUnit": "",
        "rangeEndUnitOrder": 999,
        "courseRanges": course_ranges,
        "primaryStandardCourse": "",
        "_rangeReason": "multi_course_exam",
    }


def resolve_units_from_names(unit_names, grade):
    resolved = []

    for unit_name in unit_names:
        unit_compact = compact_text(unit_name)
        if not unit_compact:
            continue

        for unit in UNITS_BY_GRADE.get(grade, []):
            name_compact = compact_text(unit["name"])
            if unit_compact == name_compact or unit_compact in name_compact or name_compact in unit_compact:
                resolved.append(unit)
                break

    return dedupe_units(resolved)


def resolve_units_from_course_names(course_names, grade):
    resolved = []
    seen = set()

    for course_name in course_names:
        course = COURSE_BY_ALIAS.get(compact_text(course_name))
        if not course or course.get("grade") != grade:
            continue
        for unit in UNITS_BY_COURSE_CODE.get(course["course_code"], []):
            if unit["key"] not in seen:
                seen.add(unit["key"])
                resolved.append(unit)

    return resolved


def resolve_units_from_topic(topic, grade):
    topic_compact = compact_text(strip_suffixes(topic))
    if not topic_compact:
        return []

    aliases = {
        "일차방정식활용": "문자와 식",
        "유리수와순환소수": "수와 식",
        "단항식의계산": "수와 식",
        "제곱근과실수": "실수와 그 계산",
        "항등식과나머지정리": "항등식과 나머지 정리",
        "복소수": "복소수와 이차방정식",
        "이차방정식": "복소수와 이차방정식",
        "이차함수": "이차방정식과 이차함수",
        "경우의수": "합의 법칙과 곱의 법칙",
        "순열과조합": "순열과 조합",
        "행렬": "행렬과 그 연산",
        "등차수열": "등차수열과 등비수열",
        "등비수열": "등차수열과 등비수열",
        "순열": "순열과 조합",
        "조합": "순열과 조합",
        "확률의뜻과활용": "확률의 뜻과 활용",
        "확률의개념과활용": "확률의 뜻과 활용",
        "미분계수와도함수": "도함수",
        "벡터": "벡터의 연산",
        "지수로그": "지수와 로그",
        "지수로그함수": "지수와 로그",
        "삼각함수": "삼각함수",
        "사인코사인법칙": "사인법칙과 코사인법칙",
    }

    topic_candidates = [topic_compact]
    topic_candidates.extend(compact_text(x) for x in re.split(r"[_/\-\s]+", str(topic or "")) if compact_text(x))

    for unit in UNITS_BY_GRADE.get(grade, []):
        unit_compact = compact_text(unit["name"])
        for candidate in topic_candidates:
            target = aliases.get(candidate, candidate)
            if target == unit_compact or target in unit_compact or unit_compact in target:
                return [unit]

    return []


def resolve_units_from_file_context(filename, meta):
    stem = os.path.splitext(os.path.basename(filename))[0]
    grade = meta.get("grade", "")

    if grade == "중2" and "RPM_중2_2-2_부록_대표문제다시풀기_중2" in stem:
        wanted = ("M2-05", "M2-06", "M2-07", "M2-08")
        return [UNIT_BY_KEY[k] for k in wanted if k in UNIT_BY_KEY]

    return []


def is_exam_similar_file(filename):
    stem = os.path.splitext(os.path.basename(filename))[0]
    return bool(re.fullmatch(r"\d{2,4}_.+_[12]학기_(중간|기말)_[중고][123]_유사\d*", stem))


def build_origin_exam_filename(filename):
    stem = os.path.splitext(os.path.basename(filename))[0]
    origin_stem = re.sub(r"_유사\d*$", "_기출", stem)
    return origin_stem + ".js"


def extract_range_meta_from_js(filepath, meta, origin_range_map=None):
    filename = os.path.basename(filepath)

    if is_exam_similar_file(filename) and origin_range_map:
        origin_file = build_origin_exam_filename(filename)
        inherited = origin_range_map.get(origin_file)
        if inherited and (inherited.get("courseRanges") or inherited.get("rangeStartUnitKey")):
            copied = json.loads(json.dumps(inherited, ensure_ascii=False))
            copied["_rangeReason"] = "inherit_from_origin_exam"
            return copied

    try:
        text = read_text_file(filepath)
    except Exception:
        return make_empty_range("file_read_fail")

    raw_keys = extract_standard_unit_keys(text)
    units_by_key = dedupe_units([UNIT_BY_KEY.get(k) for k in raw_keys])

    if units_by_key:
        return build_range_payload(units_by_key, "question_keys", meta)

    literal_keys = extract_literal_unit_keys(text)
    units_by_literal_key = dedupe_units([UNIT_BY_KEY.get(k) for k in literal_keys])

    if units_by_literal_key:
        return build_range_payload(units_by_literal_key, "literal_question_keys", meta)

    units_by_course_code = extract_course_units_from_course_codes(text)
    if units_by_course_code:
        return build_range_payload(units_by_course_code, "course_code_keys", meta)

    unit_names = extract_standard_unit_names(text)
    units_by_name = resolve_units_from_names(unit_names, meta.get("grade", ""))

    if units_by_name:
        return build_range_payload(units_by_name, "unit_name_match", meta)

    topic_units = resolve_units_from_topic(meta.get("topic", ""), meta.get("grade", ""))

    if topic_units:
        return build_range_payload(topic_units, "topic_alias_fallback", meta)

    file_context_units = resolve_units_from_file_context(filename, meta)
    if file_context_units:
        return build_range_payload(file_context_units, "file_context_fallback", meta)

    course_names = extract_standard_course_names(text)
    units_by_course_name = resolve_units_from_course_names(course_names, meta.get("grade", ""))
    if units_by_course_name:
        return build_range_payload(units_by_course_name, "course_name_match", meta)

    return make_empty_range("unresolved")


# =========================================================
# 5. 하위 폴더 스캔 / 경로 분류
# =========================================================
def collect_js_files_recursive(exams_path):
    results = []

    for path in exams_path.rglob("*.js"):
        if not path.is_file():
            continue

        rel_path = normalize_slash(path.relative_to(exams_path))
        name = path.name
        top_level = rel_path.split("/", 1)[0]

        if name.lower() in ("db.js", "concept_map.js"):
            continue
        if top_level not in PRODUCTION_EXAM_ROOTS:
            continue

        results.append({
            "abs_path": path,
            "rel_path": rel_path,
            "filename": name,
        })

    results.sort(key=lambda x: x["rel_path"])
    return results


def is_already_classified_relpath(rel_path):
    first = normalize_slash(rel_path).split("/")[0]
    return first in ("original", "similar", "types")


def infer_folder_relpath(meta):
    grade_folder = grade_to_folder(meta.get("grade", ""))

    if meta.get("contentType") == "기출":
        term_folder = semester_exam_folder(meta.get("semester", ""), meta.get("examType", ""))
        if grade_folder and term_folder:
            return normalize_slash(f"original/{grade_folder}/{term_folder}/{os.path.basename(meta.get('file', ''))}")
        if grade_folder:
            return normalize_slash(f"original/{grade_folder}/unsorted/{os.path.basename(meta.get('file', ''))}")
        return normalize_slash(f"original/unsorted/{os.path.basename(meta.get('file', ''))}")

    if meta.get("contentType") in ("단원평가", "쪽지"):
        term_folder = semester_exam_folder(meta.get("semester", ""), meta.get("examType", ""))
        if grade_folder and term_folder:
            return normalize_slash(f"similar/{grade_folder}/{term_folder}/{os.path.basename(meta.get('file', ''))}")
        if grade_folder:
            return normalize_slash(f"similar/{grade_folder}/unsorted/{os.path.basename(meta.get('file', ''))}")
        return normalize_slash(f"similar/unsorted/{os.path.basename(meta.get('file', ''))}")

    if meta.get("contentType") == "유형":
        if grade_folder:
            return normalize_slash(f"types/{grade_folder}/{os.path.basename(meta.get('file', ''))}")
        return normalize_slash(f"types/unsorted/{os.path.basename(meta.get('file', ''))}")

    if grade_folder:
        return normalize_slash(f"types/{grade_folder}/{os.path.basename(meta.get('file', ''))}")
    return normalize_slash(f"types/unsorted/{os.path.basename(meta.get('file', ''))}")


def normalize_meta_file_path(meta, rel_path):
    rel_path = normalize_slash(rel_path)
    filename = os.path.basename(rel_path)

    if is_already_classified_relpath(rel_path):
        meta["file"] = rel_path
    else:
        meta["file"] = infer_folder_relpath({**meta, "file": filename})

    return meta


# =========================================================
# 5b. 교과서(textbooks/) 등록
# =========================================================
# Textbook paths carry no grade segment, so registration is driven by a reviewed
# manifest (archive/data/textbook-source-manifest-v1.json): folder -> publisher /
# subject / grade / unit-key vocabulary. archive2-canonical.js embeds the same
# folder -> grade table (tests/archive2-textbook-manifest.test.js keeps them equal).
# Rows already in db.js are preserved verbatim; only unregistered files get a new,
# deterministic row. Question content is never read for anything but the title,
# the question count and the consistency checks below.
def load_textbook_manifest(archive_dir):
    path = Path(archive_dir) / TEXTBOOK_MANIFEST_RELPATH
    manifest = json.loads(read_text_file(path))
    if manifest.get("schemaVersion") != "archive-textbook-source-manifest-v1":
        raise ValueError(f"unsupported textbook manifest schema: {manifest.get('schemaVersion')}")
    for folder, cfg in manifest.get("folders", {}).items():
        for field in ("publisher", "subject", "questionStandardCourse", "grade", "curriculum", "unitKeys"):
            if not str(cfg.get(field, "")).strip():
                raise ValueError(f"textbook manifest folder {folder} lacks {field}")
        if cfg["unitKeys"] not in ("profile", "chapter"):
            raise ValueError(f"textbook manifest folder {folder} has unknown unitKeys {cfg['unitKeys']}")
    return manifest


def collect_textbook_js_files(exams_path, manifest):
    registered_folders = manifest.get("folders", {})
    duplicate_folders = manifest.get("unregisteredDuplicateFolders", {})
    files, unmanifested, duplicates = [], [], []
    for path in sorted((Path(exams_path) / TEXTBOOK_ROOT).rglob("*.js")):
        if not path.is_file():
            continue
        rel_path = normalize_slash(path.relative_to(exams_path))
        folder = rel_path.split("/")[1] if rel_path.count("/") >= 2 else ""
        if folder in duplicate_folders:
            duplicates.append(rel_path)
        elif folder in registered_folders:
            files.append({"abs_path": path, "rel_path": rel_path, "folder": folder})
        else:
            unmanifested.append(rel_path)
    return files, unmanifested, duplicates


def read_js_window_string(text, name):
    match = re.search(r"window\." + re.escape(name) + r'\s*=\s*("(?:[^"\\\n]|\\.)*")', text)
    if not match:
        return ""
    try:
        return str(json.loads(match.group(1))).strip()
    except ValueError:
        return ""


def check_textbook_consistency(file_info, cfg, text):
    """Reject a new textbook row whose own content disagrees with the reviewed folder entry."""
    problems = []
    stem = Path(file_info["rel_path"]).stem
    suffix = re.search(r"_([중고][123])$", stem)
    if suffix and suffix.group(1) != cfg["grade"]:
        problems.append(f"file name grade {suffix.group(1)} != manifest grade {cfg['grade']}")
    # `level` is a school grade in chapter-keyed sets; other sets use it for a difficulty label.
    levels = {v for v in re.findall(r"[\"']level[\"']\s*:\s*[\"']([^\"']+)[\"']", text)
              if re.fullmatch(r"[중고][123]", v)}
    if levels and levels != {cfg["grade"]}:
        problems.append(f"question level {sorted(levels)} != manifest grade {cfg['grade']}")
    courses = set(re.findall(r"[\"']standardCourse[\"']\s*:\s*[\"']([^\"']+)[\"']", text))
    if cfg["unitKeys"] == "chapter" and courses and courses != {cfg["questionStandardCourse"]}:
        problems.append(f"question standardCourse {sorted(courses)} != manifest {cfg['questionStandardCourse']}")
    return problems


def build_textbook_row(file_info, cfg):
    filepath = file_info["abs_path"]
    text = read_text_file(filepath)
    problems = check_textbook_consistency(file_info, cfg, text)
    if problems:
        raise ValueError(f"textbook registration refused for {file_info['rel_path']}: " + "; ".join(problems))
    qcount = extract_qcount_from_js(filepath)
    if qcount == 0:
        raise ValueError(f"textbook qCount extraction failed: {file_info['rel_path']}")
    topic = read_js_window_string(text, "examTitle") or Path(file_info["rel_path"]).stem.replace("_", " ")
    row = {
        "file": file_info["rel_path"],
        "school": cfg["publisher"],
        "topic": topic,
        "grade": cfg["grade"],
        "examType": "textbook",
        "subject": cfg["subject"],
        "contentType": "교과서",
        "qCount": qcount,
    }
    # Chapter-numbered keys (H22-C1-0N ...) are not unit-profile keys, so no profile
    # unit range can be derived from them; the row carries only the course.
    if cfg["unitKeys"] == "profile":
        range_meta = extract_range_meta_from_js(filepath, {"grade": cfg["grade"], "topic": topic})
        row.update({k: v for k, v in range_meta.items() if not k.startswith("_") and k != "primaryStandardCourse"})
    row["primaryStandardCourse"] = cfg["subject"]
    return row


# =========================================================
# 6. 정렬/검증/빌드
# =========================================================
def sort_key(item):
    grade_order = {"고3": 0, "고2": 1, "고1": 2, "중3": 3, "중2": 4, "중1": 5}
    type_order = {"기출": 0, "단원평가": 1, "쪽지": 2, "유형": 3}
    year = item.get("year")
    year_key = int(year) if isinstance(year, int) else -1
    return (
        -year_key,
        grade_order.get(item.get("grade", ""), 99),
        type_order.get(item.get("contentType", ""), 99),
        item.get("school", ""),
        item.get("examType", ""),
        item.get("subject", ""),
        item.get("topic", ""),
        item.get("file", "")
    )


def validate_db_js_content(content):
    bad_patterns = [
        r'"연도"\s*:',
        r'"학교"\s*:',
        r'"시험"\s*:',
        r'\d{2,4}년\s*,',
        r'window\.mainDB\s*=\s*\{\s*"시험"',
        r'"file"\s*:\s*"exams/',
        r'"file"\s*:\s*"\\',
    ]

    for pattern in bad_patterns:
        if re.search(pattern, content):
            raise ValueError(f"금지 패턴 검출: {pattern}")

    if '"exams"' not in content:
        raise ValueError('window.mainDB.exams 구조가 없습니다.')


def parse_existing_db_content(content):
    m = re.search(r"window\.mainDB\s*=\s*(\{.*\})\s*;?\s*$", content, re.S)
    if not m:
        return {"exams": []}
    data = json.loads(m.group(1))
    if not isinstance(data, dict) or not isinstance(data.get("exams"), list):
        return {"exams": []}
    return data


def load_existing_db(output_path):
    if not output_path.exists():
        return {"exams": []}
    try:
        return parse_existing_db_content(read_text_file(output_path))
    except Exception as e:
        print(f"⚠️ 기존 db.js 비교 생략: {e}")
        return {"exams": []}


def infer_new_subject(meta, range_meta):
    """Infer subject only for newly discovered files.

    Existing DB entries are authoritative because many legacy/original files
    carry curated subject values that cannot be recovered reliably from their
    filenames alone. New similar files still need a usable subject for the DB
    contract and question-index metadata gate.
    """
    current = str(meta.get("subject", "") or "").strip()
    if current:
        return current

    grade = str(meta.get("grade", "") or "").strip()
    semester = str(meta.get("semester", "") or "").strip()
    topic = compact_text(meta.get("topic", ""))

    if grade == "고1" and semester == "2":
        return "공통수학2"

    topic_subjects = {
        "수학I": "수학I",
        "수학II": "수학II",
        "확률과통계": "확률과 통계",
        "확률과 통계": "확률과 통계",
        "대수": "대수",
        "공통수학1": "공통수학1",
        "공통수학2": "공통수학2",
    }
    if topic in topic_subjects:
        return topic_subjects[topic]

    courses = []
    primary = str(range_meta.get("primaryStandardCourse", "") or "").strip()
    if primary:
        courses.append(primary)
    for course_range in range_meta.get("courseRanges", []) or []:
        course = str(course_range.get("standardCourse", "") or "").strip()
        if course and course not in courses:
            courses.append(course)

    if grade == "고1" and semester == "1":
        for preferred in ("공통수학1", "수학(상)"):
            if preferred in courses:
                return preferred
    return courses[0] if courses else ""


def build_db_diff_summary(previous_db, next_db):
    prev_items = {
        str(item.get("file", "")): item
        for item in previous_db.get("exams", [])
        if isinstance(item, dict) and item.get("file")
    }
    next_items = {
        str(item.get("file", "")): item
        for item in next_db.get("exams", [])
        if isinstance(item, dict) and item.get("file")
    }

    added = sorted(set(next_items) - set(prev_items))
    removed = sorted(set(prev_items) - set(next_items))
    changed = sorted(
        file
        for file in set(prev_items) & set(next_items)
        if prev_items[file] != next_items[file]
    )

    return {
        "added": added,
        "removed": removed,
        "changed": changed,
        "previous_count": len(prev_items),
        "next_count": len(next_items),
    }


def print_limited_file_list(title, files, limit=20):
    if not files:
        return
    print(f"{title}({len(files)}개):")
    for file in files[:limit]:
        print("  -", file)
    if len(files) > limit:
        print(f"  ... 외 {len(files) - limit}개")


def build_engine_db():
    try:
        archive_dir, exams_path, output_path = resolve_project_paths()
    except Exception as e:
        print(f"❌ 오류: {e}")
        return

    if not exams_path.exists():
        print(f"❌ 오류: '{exams_path}' 폴더를 찾을 수 없습니다.")
        return

    previous_db_content = load_existing_db(output_path)
    previous_by_file = {
        str(item.get("file", "")): item
        for item in previous_db_content.get("exams", [])
        if isinstance(item, dict) and item.get("file")
    }
    all_files = collect_js_files_recursive(exams_path)

    exams_list = []
    skipped = []
    qcount_failed = []
    range_failed = []
    runtime_qcount_files = set()
    config = archive_dir.parent / ".archive-meta-register" / "auto" / "config.json"
    enrolled = set(json.loads(read_text_file(config)).get("explicitQuestionUidEnrollments", [])) if config.is_file() else set()

    parsed_meta_map = {}
    textbook_manifest = load_textbook_manifest(archive_dir)

    for file_info in all_files:
        filename = file_info["filename"]
        rel_path = file_info["rel_path"]

        meta = parse_source_metadata(filename, rel_path, file_info["abs_path"], textbook_manifest)
        if meta and meta.get("file"):
            meta = normalize_meta_file_path(meta, rel_path)
            parsed_meta_map[rel_path] = meta
        else:
            skipped.append(rel_path)

    origin_range_map = {}

    for file_info in all_files:
        rel_path = file_info["rel_path"]
        filename = file_info["filename"]
        meta = parsed_meta_map.get(rel_path)

        if not meta or meta.get("contentType") != "기출":
            continue

        filepath = file_info["abs_path"]
        range_meta = extract_range_meta_from_js(filepath, meta, origin_range_map={})

        if range_meta.get("courseRanges") or range_meta.get("rangeStartUnitKey"):
            payload = {
                "rangeStartUnitKey": range_meta.get("rangeStartUnitKey", ""),
                "rangeStartUnit": range_meta.get("rangeStartUnit", ""),
                "rangeStartUnitOrder": range_meta.get("rangeStartUnitOrder", 999),
                "rangeEndUnitKey": range_meta.get("rangeEndUnitKey", ""),
                "rangeEndUnit": range_meta.get("rangeEndUnit", ""),
                "rangeEndUnitOrder": range_meta.get("rangeEndUnitOrder", 999),
                "courseRanges": range_meta.get("courseRanges", []),
                "primaryStandardCourse": range_meta.get("primaryStandardCourse", ""),
            }

            origin_range_map[filename] = payload
            origin_range_map[os.path.basename(meta.get("file", filename))] = payload

    for file_info in all_files:
        rel_path = file_info["rel_path"]
        meta = parsed_meta_map.get(rel_path)
        if not meta:
            continue

        filepath = file_info["abs_path"]
        qcount = extract_qcount_from_js(filepath)
        meta["qCount"] = qcount
        # Enrolled exams can legitimately gain questions while keeping old student links.
        if has_runtime_question_filter(filepath) or (
            rel_path in enrolled and has_explicit_question_count(filepath, qcount)
        ):
            runtime_qcount_files.add(rel_path)

        if qcount == 0:
            qcount_failed.append(rel_path)

        range_meta = extract_range_meta_from_js(filepath, meta, origin_range_map)
        meta.update({k: v for k, v in range_meta.items() if not k.startswith("_")})

        if not range_meta.get("courseRanges") and not range_meta.get("rangeStartUnitKey"):
            range_failed.append(f'{rel_path} ({range_meta.get("_rangeReason", "unknown")})')

        exams_list.append(meta)

    if skipped:
        raise ValueError(
            "production JS filename parse failed; refusing to write a partial db.js: "
            + ", ".join(skipped)
        )
    if qcount_failed:
        raise ValueError(
            "production JS qCount extraction failed; refusing to write db.js: "
            + ", ".join(qcount_failed)
        )

    generated_by_file = {str(item.get("file", "")): item for item in exams_list}
    # This builder owns only PRODUCTION_EXAM_ROOTS. Other DB roots (for example
    # textbooks/) are maintained by separate pipelines and must be preserved
    # verbatim instead of being treated as disappeared production files.
    managed_previous_by_file = {
        file: item
        for file, item in previous_by_file.items()
        if normalize_slash(file).split("/", 1)[0] in PRODUCTION_EXAM_ROOTS
    }
    passthrough_previous = [
        dict(item)
        for file, item in previous_by_file.items()
        if normalize_slash(file).split("/", 1)[0] not in PRODUCTION_EXAM_ROOTS
    ]
    removed = sorted(set(managed_previous_by_file) - set(generated_by_file))
    if removed:
        raise ValueError(
            "production JS disappeared from the managed inventory; refusing to delete DB entries: "
            + ", ".join(removed[:20])
            + (f" (외 {len(removed) - 20}개)" if len(removed) > 20 else "")
        )

    merged_exams = []
    preserved_count = 0
    new_count = 0
    for generated in exams_list:
        file_key = str(generated.get("file", ""))
        existing = previous_by_file.get(file_key)
        if existing:
            # Existing DB metadata may contain deliberate/manual corrections
            # that filename heuristics cannot reconstruct. Preserve the full
            # record; static source counting cannot see runtime filters such
            # as questionBank = questionBank.filter(...).
            merged = dict(existing)
            if file_key in runtime_qcount_files:
                merged["qCount"] = generated.get("qCount", 0)
            if not str(merged.get("subject", "") or "").strip():
                inferred_subject = infer_new_subject(
                    generated,
                    {
                        "primaryStandardCourse": generated.get("primaryStandardCourse", ""),
                        "courseRanges": generated.get("courseRanges", []),
                    },
                )
                if inferred_subject:
                    merged["subject"] = inferred_subject
            merged_exams.append(merged)
            preserved_count += 1
        else:
            generated["subject"] = infer_new_subject(
                generated,
                {
                    "primaryStandardCourse": generated.get("primaryStandardCourse", ""),
                    "courseRanges": generated.get("courseRanges", []),
                },
            )
            merged_exams.append(generated)
            new_count += 1

    merged_exams.extend(passthrough_previous)
    preserved_count += len(passthrough_previous)

    textbook_files, textbook_unmanifested, textbook_duplicates = collect_textbook_js_files(
        exams_path, textbook_manifest
    )
    textbook_new = 0
    for file_info in textbook_files:
        if file_info["rel_path"] in previous_by_file:
            continue
        merged_exams.append(build_textbook_row(file_info, textbook_manifest["folders"][file_info["folder"]]))
        textbook_new += 1
    new_count += textbook_new
    exams_list = sorted(merged_exams, key=sort_key)

    db_content = {"exams": exams_list}
    diff_summary = build_db_diff_summary(previous_db_content, db_content)

    output_text = "window.mainDB = "
    output_text += json.dumps(db_content, ensure_ascii=False, indent=2)
    output_text += ";\n"

    validate_db_js_content(output_text)

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(output_text)

    print(f"✅ db.js 생성 완료: 총 {len(exams_list)}개 파일 등록")
    print(
        "✅ DB 변경 요약: "
        f"이전 {diff_summary['previous_count']}개 → 현재 {diff_summary['next_count']}개 "
        f"(추가 {len(diff_summary['added'])} / 삭제 {len(diff_summary['removed'])} / 메타 변경 {len(diff_summary['changed'])})"
    )
    print(f"✅ 기존 메타데이터 보존: {preserved_count}개; 신규 inventory 등록: {new_count}개")
    print_limited_file_list("➕ 새로 추가됨", diff_summary["added"])
    print_limited_file_list("➖ DB에서 제거됨", diff_summary["removed"])
    print_limited_file_list("✏️ 메타 변경됨", diff_summary["changed"])
    print(f"✅ archive 기준 위치: {archive_dir}")
    print(f"✅ exams 기준 위치: {exams_path}")
    print(f"✅ db.js 출력 위치: {output_path}")
    print("✅ 출력 구조: window.mainDB.exams")
    print("✅ file 경로: exams/ 제외, exams 내부 상대경로")
    print("✅ 하위 폴더 스캔: original / similar / types 포함")
    print("✅ 유형 폴더 학년 구분 대응: types/high/h1~h3, types/middle/m1~m3")
    print("✅ 금지 구조 검사 통과: \"시험\", \"연도\", \"학교\", 2026년 패턴, file: exams/ 없음")

    print(f"✅ 교과서 등록: 신규 {textbook_new}개 (매니페스트 {TEXTBOOK_MANIFEST_RELPATH})")
    if textbook_duplicates:
        print(f"ℹ️ 교과서 중복 폴더 미등록({len(textbook_duplicates)}개): 매니페스트 unregisteredDuplicateFolders")
    if textbook_unmanifested:
        print(f"⚠️ 교과서 매니페스트에 없는 폴더라 등록하지 않음({len(textbook_unmanifested)}개):")
        for x in textbook_unmanifested:
            print("  -", x)

    if skipped:
        print(f"⚠️ 파일명 규칙 미매칭으로 건너뜀({len(skipped)}개):")
        for x in skipped:
            print("  -", x)

    if qcount_failed:
        print(f"⚠️ qCount 추출 실패 또는 0개({len(qcount_failed)}개):")
        for x in qcount_failed:
            print("  -", x)

    if range_failed:
        print(f"⚠️ range 메타 추론 실패({len(range_failed)}개):")
        for x in range_failed:
            print("  -", x)


def run_pipeline_command(label, command, cwd):
    print(f"\n▶ {label}")
    print("  $", " ".join(str(part) for part in command))
    subprocess.run([str(part) for part in command], cwd=str(cwd), check=True)
    print(f"✅ {label}")


def verify_existing_source_inventory(arguments):
    """Check only the affected rows and inherited ranges before reusing db.js."""
    if not arguments or len(arguments) % 2:
        raise ValueError("--verify-existing-source-inventory requires SOURCE BEFORE pairs")
    _, exams_path, output_path = resolve_project_paths()
    registered = {
        item["file"]: item
        for item in load_existing_db(output_path).get("exams", [])
    }
    for source, old_file in zip(arguments[::2], arguments[1::2]):
        relative = Path(source)
        if relative.is_absolute() or ".." in relative.parts or not source.startswith(("original/", "similar/")):
            raise ValueError(f"invalid registered exam path: {source}")
        metadata = registered.get(source)
        if not metadata or not str(metadata.get("subject", "")).strip():
            raise ValueError(f"missing registered inventory metadata: {source}")
        current_file = exams_path / relative

        def inputs(filepath):
            parsed = parse_source_metadata(relative.name, source, filepath)
            if not parsed or normalize_meta_file_path(parsed, source).get("file") != source:
                raise ValueError(f"invalid current inventory row: {source}")
            return (
                parsed,
                extract_qcount_from_js(filepath),
                has_runtime_question_filter(filepath),
                extract_range_meta_from_js(filepath, parsed, origin_range_map={}),
            )

        before = inputs(Path(old_file))
        after = inputs(current_file)
        if before != after or not after[1] or after[1] != metadata.get("qCount"):
            raise ValueError(f"source inventory or inherited ranges changed: {source}")
    print(json.dumps({"status": "PASS", "sources": arguments[::2]}, ensure_ascii=False))


def run_archive_registration_sync(metadata_only=False):
    archive_dir, _, _ = resolve_project_paths()
    repo_root = archive_dir.parent
    intelligence = archive_dir / "tools" / "intelligence"

    print("============================================================")
    if metadata_only:
        print(" Archive 등록 자동 동기화: META HOLD → CATALOG")
    else:
        print(" Archive 등록 자동 동기화: DB → UID → META HOLD → INDEX → CATALOG")
    print("============================================================")

    if not metadata_only:
        # Source JS is the inventory authority. Existing DB metadata is preserved
        # by build_engine_db(); genuinely new source files are registered.
        build_engine_db()

        run_pipeline_command(
            "문항 UID 증분 동기화",
            ["node", intelligence / "sync-question-identity-map-v1.mjs"],
            repo_root,
        )
    run_pipeline_command(
        "신규 문항 metadata HOLD 동기화",
        ["node", intelligence / "sync-pending-question-metadata-v1.mjs"],
        repo_root,
    )
    if not metadata_only:
        run_pipeline_command(
            "문항 UID runtime 갱신",
            ["node", intelligence / "build-question-identity-runtime.mjs"],
            repo_root,
        )
        run_pipeline_command(
            "Question index 갱신",
            ["node", archive_dir / "tools" / "build-question-index.mjs"],
            repo_root,
        )
    run_pipeline_command(
        "Meta Foundation runtime source rename 동기화",
        ["node", archive_dir / "tools" / "meta-foundation" / "sync-runtime-source-path-renames.mjs"],
        repo_root,
    )
    # The ready-catalog command settles runtime readiness, regenerates parent links,
    # and rebuilds the bound catalog when the parent links change.
    run_pipeline_command(
        "Archive 2.0 catalog/runtime readiness 및 부모 연결 갱신",
        ["node", archive_dir / "tools" / "build-archive2-ready-catalog.mjs"],
        repo_root,
    )
    run_pipeline_command(
        "기본 L1/L2 부모 연결 안정성 검증",
        ["node", archive_dir / "tools" / "build-basic-scope-parent-links.mjs", "--check"],
        repo_root,
    )
    run_pipeline_command(
        "Archive 2.0 crosswalk inventory 갱신",
        ["node", archive_dir / "tools" / "build-archive2-crosswalk-inventory.mjs"],
        repo_root,
    )
    run_pipeline_command(
        "Archive 등록 parity 검증",
        ["node", archive_dir / "tools" / "verify-archive-registration.mjs"],
        repo_root,
    )
    run_pipeline_command(
        "Archive 2.0 catalog stale 검증",
        ["node", archive_dir / "tools" / "build-archive2-catalog.mjs", "--check"],
        repo_root,
    )

    run_pipeline_command(
        "Meta Foundation runtime readiness 결속 검증",
        ["node", archive_dir / "tools" / "meta-foundation" / "refresh-runtime-source-readiness.mjs", "--check"],
        repo_root,
    )

    print("\n✅ ARCHIVE REGISTRATION SYNC PASS")
    if not metadata_only:
        print("   - 신규 시험지 DB/UID/Archive2 노출은 자동 동기화")
    print("   - 기존 Meta Foundation canonical은 자동 수정하지 않음")
    print("   - 신규 semantic L3/L4/difficulty는 review_required HOLD로 보존")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--verify-existing-source-inventory":
        verify_existing_source_inventory(sys.argv[2:])
    elif sys.argv[1:] == ["--metadata-only"]:
        run_archive_registration_sync(metadata_only=True)
    elif "--db-only" in sys.argv:
        build_engine_db()
    else:
        run_archive_registration_sync()
