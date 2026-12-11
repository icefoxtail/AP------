/* One teacher action per persisted class assignment. Both screens use the same state labels. */
(function (global) {
  "use strict";

  const pending = new Set();
  const selector = "button[data-student-visibility]";
  const escape = value => String(value ?? "").replace(/[&<>"']/g, ch =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  const known = value => value === true || value === false || value === 0 || value === 1;
  const label = hidden => hidden ? "학생 공개" : "학생에게 숨김";
  const status = hidden => hidden ? "숨김" : "공개 중";

  function markup(assignment, { buttonClass = "", name = "", focus = "" } = {}) {
    if (!assignment?.id || assignment.cancelled_at || !known(assignment.student_hidden)) return "";
    const id = String(assignment.id);
    const hidden = Boolean(assignment.student_hidden);
    const busy = pending.has(id);
    return `<span class="assignment-visibility"><span data-visibility-state aria-live="polite">${status(hidden)}</span>
      <button type="button" class="${escape(buttonClass)}" data-student-visibility="${escape(id)}"
        data-hidden="${Number(hidden)}" data-label="${escape(name)}" data-focus="${escape(focus)}"
        aria-label="${escape([name, label(hidden)].filter(Boolean).join(" · "))}"${busy ? ' disabled aria-busy="true"' : ""}>${label(hidden)}</button>
      <span class="assignment-visibility-error" data-visibility-error role="status" hidden></span></span>`;
  }

  async function activate(button, patch, onChange) {
    const id = button.dataset.studentVisibility;
    if (!id || button.disabled || pending.has(id)) return;
    const wantHidden = button.dataset.hidden !== "1";
    const buttons = () => Array.from(button.ownerDocument.querySelectorAll(selector))
      .filter(el => el.dataset.studentVisibility === id);
    pending.add(id);
    for (const el of buttons()) {
      el.disabled = true;
      el.setAttribute("aria-busy", "true");
      el.parentElement.querySelector("[data-visibility-error]").hidden = true;
    }
    try {
      const result = await patch(id, wantHidden);
      const assignment = result?.assignment;
      if (!result?.success || String(assignment?.id) !== id || !known(assignment.student_hidden)) {
        throw new Error(result?.status === 409 ? "출제 대상을 다시 확인해 주세요." : "저장하지 못했습니다. 다시 눌러 주세요.");
      }
      const hidden = Boolean(assignment.student_hidden);
      for (const el of buttons()) {
        el.dataset.hidden = String(Number(hidden));
        el.textContent = label(hidden);
        el.setAttribute("aria-label", [el.dataset.label, label(hidden)].filter(Boolean).join(" · "));
        el.parentElement.querySelector("[data-visibility-state]").textContent = status(hidden);
      }
      for (const badge of button.ownerDocument.querySelectorAll("[data-visibility-badge]")) {
        if (badge.dataset.visibilityBadge === id) badge.hidden = !hidden;
      }
      onChange?.(assignment);
      button.ownerDocument.dispatchEvent(new CustomEvent("assignment-student-visibility", { detail: assignment }));
    } catch (error) {
      const feedback = button.parentElement?.querySelector("[data-visibility-error]");
      if (feedback) {
        feedback.textContent = error?.message === "출제 대상을 다시 확인해 주세요."
          ? error.message : "저장하지 못했습니다. 다시 눌러 주세요.";
        feedback.hidden = false;
      }
    } finally {
      pending.delete(id);
      for (const el of buttons()) {
        el.disabled = false;
        el.removeAttribute("aria-busy");
      }
    }
  }

  global.AssignmentStudentVisibility = Object.freeze({ selector, known, markup, activate });
})(globalThis);
