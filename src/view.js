import { subscribe } from "valtio/vanilla";

const successMessage = "El RSS se cargó correctamente";

const invalidInputClasses = ["ring-2", "ring-red-500"];
const errorFeedbackClasses = ["text-red-500"];
const successFeedbackClasses = ["text-green-500"];

const renderInvalid = ({ input, feedback, submit }, error) => {
  submit.disabled = false;
  input.classList.add(...invalidInputClasses);
  input.setAttribute("aria-invalid", "true");
  feedback.classList.remove(...successFeedbackClasses);
  feedback.classList.add(...errorFeedbackClasses);
  feedback.textContent = error;
};

const renderSuccess = ({ form, input, feedback, submit }) => {
  submit.disabled = false;
  input.classList.remove(...invalidInputClasses);
  input.removeAttribute("aria-invalid");
  feedback.classList.remove(...errorFeedbackClasses);
  feedback.classList.add(...successFeedbackClasses);
  feedback.textContent = successMessage;
  form.reset();
  input.focus();
};

const renderForm = (elements, { status, error }) => {
  switch (status) {
    case "validating":
      elements.submit.disabled = true;
      break;
    case "invalid":
      renderInvalid(elements, error);
      break;
    case "success":
      renderSuccess(elements);
      break;
    default:
      break;
  }
};

export default (state, elements) => {
  subscribe(state.form, () => renderForm(elements, state.form));
};
