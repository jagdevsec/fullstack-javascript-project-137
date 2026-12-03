import { subscribe } from "valtio/vanilla";
import { subscribeKey } from "valtio/vanilla/utils";

const invalidInputClasses = ["ring-2", "ring-red-500"];
const errorFeedbackClasses = ["text-red-500"];
const successFeedbackClasses = ["text-green-500"];

const setFormLocked = ({ input, submit }, locked) => {
  input.readOnly = locked;
  submit.disabled = locked;
};

const renderFailed = (elements, error, i18n) => {
  const { input, feedback } = elements;
  setFormLocked(elements, false);
  input.classList.add(...invalidInputClasses);
  input.setAttribute("aria-invalid", "true");
  feedback.classList.remove(...successFeedbackClasses);
  feedback.classList.add(...errorFeedbackClasses);
  feedback.textContent = i18n.t(error);
};

const renderSuccess = (elements, i18n) => {
  const { form, input, feedback } = elements;
  setFormLocked(elements, false);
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
    case "sending":
      setFormLocked(elements, true);
      break;
    case "failed":
      renderFailed(elements, error, i18n);
      break;
    case "success":
      renderSuccess(elements, i18n);
      break;
    default:
      break;
  }
};

const buildCard = (title) => {
  const card = document.createElement("div");
  card.className = "rounded-lg bg-white p-4 text-gray-900 shadow";

  const heading = document.createElement("h2");
  heading.className = "mb-3 text-xl font-semibold";
  heading.textContent = title;

  const list = document.createElement("ul");
  list.className = "divide-y divide-gray-200";

  card.append(heading, list);

  return { card, list };
};

const buildFeedItem = ({ title, description }) => {
  const item = document.createElement("li");
  item.className = "py-2";

  const heading = document.createElement("h3");
  heading.className = "font-semibold";
  heading.textContent = title;

  const text = document.createElement("p");
  text.className = "text-sm text-gray-500";
  text.textContent = description;

  item.append(heading, text);

  return item;
};

const buildPostItem = ({ id, title, link }, seenPostIds, i18n) => {
  const seen = seenPostIds.includes(id);

  const item = document.createElement("li");
  item.className = "flex items-start justify-between gap-4 py-2";

  const anchor = document.createElement("a");
  anchor.href = link;
  anchor.textContent = title;
  anchor.dataset.id = id;
  anchor.dataset.seen = String(seen);
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.className = seen
    ? "font-normal text-gray-500 hover:underline"
    : "font-bold text-blue-600 hover:underline";

  const button = document.createElement("button");
  button.type = "button";
  button.dataset.id = id;
  button.textContent = i18n.t("posts.preview");
  button.className =
    "shrink-0 rounded border border-blue-600 px-2 py-1 text-sm text-blue-600 hover:bg-blue-50";

  item.append(anchor, button);

  return item;
};

const renderList = (container, title, entities, buildItem) => {
  if (entities.length === 0) {
    container.replaceChildren();
    return;
  }

  const { card, list } = buildCard(title);
  list.append(...entities.map(buildItem));
  container.replaceChildren(card);
};

const renderPosts = (elements, state, i18n) =>
  renderList(elements.posts, i18n.t("posts.title"), state.posts, (post) =>
    buildPostItem(post, state.ui.seenPostIds, i18n),
  );

const renderModal = ({ modal }, { posts, ui }) => {
  const post = posts.find(({ id }) => id === ui.modalPostId);
  if (!post) {
    return;
  }

  modal.title.textContent = post.title;
  modal.body.textContent = post.description;
  modal.link.href = post.link;
  if (!modal.dialog.open) {
    modal.dialog.showModal();
  }
};

export default (state, elements, i18n) => {
  subscribe(state.form, () => renderForm(elements, state.form, i18n));
  subscribe(state.feeds, () =>
    renderList(elements.feeds, i18n.t("feeds.title"), state.feeds, buildFeedItem),
  );
  subscribe(state.posts, () => renderPosts(elements, state, i18n));
  subscribe(state.ui.seenPostIds, () => renderPosts(elements, state, i18n));
  subscribeKey(state.ui, "modalPostId", () => renderModal(elements, state));
};
