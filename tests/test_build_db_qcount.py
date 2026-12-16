import importlib.util
import sys
import tempfile
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("archive_build_db", ROOT / "archive" / "build_db.py")
build_db = importlib.util.module_from_spec(spec)
original_stdout = sys.stdout
spec.loader.exec_module(build_db)
sys.stdout = original_stdout


class TextbookSimilarFilenameTests(unittest.TestCase):
    def test_registered_subjects_rounds_and_supplement_keep_their_own_paths(self):
        for directory, stem, publisher, subject in [
            ("h1", "동아_공통수학1_경우의수와행렬_대단원평가_고1", "동아출판", "공통수학1"),
            ("h1", "미래엔_공통수학2_함수_중단원마무리_고1", "미래엔", "공통수학2"),
            ("h2", "비상_미적분1_함수의극한_중단원학습점검_고2_보충", "비상교육", "미적분I"),
            ("h2", "비상_확률과통계_확률_익힘책_고2", "비상교육", "확률과 통계"),
        ]:
            for suffix in ("유사", "유사2", "유사3"):
                filename = f"{stem}_{suffix}.js"
                relative = f"similar/high/{directory}/교과서/{filename}"
                with self.subTest(file=relative):
                    meta = build_db.parse_filename(filename, relative.replace("/", "\\"))
                    self.assertIsNotNone(meta)
                    self.assertEqual(meta["grade"], "고" + directory[1])
                    self.assertEqual(meta["school"], publisher)
                    self.assertEqual(meta["subject"], subject)
                    self.assertEqual(meta["contentType"], "교과서 유사")
                    self.assertEqual(meta["examType"], "textbook")
                    self.assertEqual(meta["topic"], Path(filename).stem)
                    self.assertEqual(build_db.normalize_meta_file_path(meta, relative)["file"], relative)

    def test_unrecognized_or_misplaced_files_still_fail_inventory_parsing(self):
        folder = "similar/high/h1/교과서"
        stem = "동아_공통수학1_경우의수와행렬_대단원평가_고1"
        for directory, title in [
            ("original/high/h1/교과서", stem + "_유사"),
            ("similar/high/h1/1mid", stem + "_유사2"),
            ("similar/high/h2/교과서", stem + "_유사3"),
            (folder, stem.replace("공통수학1", "기하") + "_유사"),
            (folder, stem.replace("동아", "미등록") + "_유사"),
            (folder, stem + "_유사4"),
            (folder, stem + "_보충"),
            (folder, stem + "_유사2_백업"),
        ]:
            filename = title + ".js"
            with self.subTest(folder=directory, file=filename):
                self.assertIsNone(build_db.parse_filename(filename, f"{directory}/{filename}"))


class BuildDbQCountTests(unittest.TestCase):
    def test_only_complete_literal_uid_bank_can_refresh_count(self):
        import json
        with tempfile.TemporaryDirectory() as temp:
            p = Path(temp) / "exam.js"
            a, b = [{"questionUid": "qid_v1_" + c * 64} for c in "ab"]
            for items, suffix, expected in [
                ([a, b], "", True), ([a, a], "", False), ([a, {}], "", False),
                ([a], "", False), ([a, b], "window.questionBank.pop();", False)
            ]:
                p.write_text("window.questionBank = " + json.dumps(items) + ";" + suffix, encoding="utf8")
                self.assertEqual(build_db.has_explicit_question_count(p, 2), expected)

    def test_extracts_questions_from_window_exam_data_root_object(self):
        source = '''window.examData = {
  "title": "sample",
  "questions": [
    {"id": 1},
    {"id": 2}
  ]
};
'''
        with tempfile.TemporaryDirectory() as temp_dir:
            exam_path = Path(temp_dir) / "sample.js"
            exam_path.write_text(source, encoding="utf-8")

            self.assertEqual(build_db.extract_qcount_from_js(exam_path), 2)

    def test_extracts_questions_from_window_exam_data_with_bare_key(self):
        source = '''window.examData = {
  title: "sample",
  questions: [
    {id: 1},
    {id: 2},
    {id: 3}
  ]
};
'''
        with tempfile.TemporaryDirectory() as temp_dir:
            exam_path = Path(temp_dir) / "sample.js"
            exam_path.write_text(source, encoding="utf-8")

            self.assertEqual(build_db.extract_qcount_from_js(exam_path), 3)

    def test_exam_data_subject_requires_explicit_value_or_known_title_suffix(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            exam_path = Path(temp_dir) / "24_sample_1학기_중간_중3_기출.js"
            exam_path.write_text(
                'window.examData = {"title":"24_sample_1학기_중간_중3_수학", "questions": []};',
                encoding="utf-8",
            )
            meta = build_db.parse_source_metadata(exam_path.name, "original/middle/m3/1mid", exam_path)
            self.assertEqual(meta["subject"], "수학")

            exam_path.write_text(
                'window.examData = {"title":"sample exam", "subject":"확률과 통계", "questions": []};',
                encoding="utf-8",
            )
            meta = build_db.parse_source_metadata(exam_path.name, "original/middle/m3/1mid", exam_path)
            self.assertEqual(meta["subject"], "확률과 통계")

            exam_path.write_text(
                'window.examData = {"title":"sample 수학 exam", "questions": []};',
                encoding="utf-8",
            )
            meta = build_db.parse_source_metadata(exam_path.name, "original/middle/m3/1mid", exam_path)
            self.assertEqual(meta["subject"], "")


if __name__ == "__main__":
    unittest.main()
