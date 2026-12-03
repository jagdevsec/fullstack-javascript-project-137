import { subscribe } from "valtio/vanilla";

const invalidInputClasses = ["ring-2", "ring-red-500"];
const errorFeedbackClasses = ["text-red-500"];
const successFeedbackClasses = ["text-green-500"];

const renderInvalid = ({ input, feedback, submit }, error, i18n) => {
  submit.disabled = false;
  input.classList.add(...invalidInputClasses);
  input.setAttribute("aria-invalid", "true");
  feedback.classList.remove(...successFeedbackClasses);
  feedback.classList.add(...errorFeedbackClasses);
  feedback.textContent = i18n.t(error);
};

const renderSuccess = ({ form, input, feedback, submit }, i18n) => {
  submit.disabled = false;
  input.classList.remove(...invalidInputClasses);
  input.removeAttribute("aria-invalid");
  feedback.classList.remove(...errorFeedbackClasses);
  feedback.classList.add(...successFeedbackClasses);
  feedback.textContent = i18n.t("feedback.success");
  form.reset();
  input.focus();
};

const renderForm = (elements, { status, error }, i18n) => {
  switch (status) {
    case "validating":
      elements.submit.disabled = true;
      break;
    case "invalid":
      renderInvalid(elements, error, i18n);
      break;
    case "success":
      renderSuccess(elements, i18n);
      break;
    default:
      break;
  }
};

export default (state, elements, i18n) => {
  subscribe(state.form, () => renderForm(elements, state.form, i18n));
};
