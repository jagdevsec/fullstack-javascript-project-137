import * as yup from "yup";
import i18next from "i18next";
import { proxy } from "valtio/vanilla";
import resources from "./locales/index.js";
import watch from "./view.js";

// yup returns translation keys; the view turns them into texts with i18next.
yup.setLocale({
  mixed: {
    required: "errors.required",
    notOneOf: "errors.duplicate",
  },
  string: {
    url: "errors.url",
  },
});

const validate = (url, feeds) => {
  const addedUrls = feeds.map((feed) => feed.url);
  const schema = yup.string().trim().required().url().notOneOf(addedUrls);

  return schema.validate(url);
};

const runApp = (i18n) => {
  const elements = {
    form: document.querySelector(".rss-form"),
    input: document.querySelector("#url-input"),
    submit: document.querySelector('.rss-form [type="submit"]'),
    feedback: document.querySelector(".feedback"),
  };

  const state = proxy({
    form: {
      status: "filling",
      error: null,
    },
    feeds: [],
  });

  watch(state, elements, i18n);

  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = new FormData(event.target).get("url");

    state.form.status = "validating";

    validate(url, state.feeds)
      .then((validUrl) => {
        state.feeds.push({ url: validUrl });
        state.form.error = null;
        state.form.status = "success";
      })
      .catch((error) => {
        state.form.error = error.message;
        state.form.status = "invalid";
      });
  });
};

export default () => {
  const i18n = i18next.createInstance();

  return i18n
    .init({
      lng: "es",
      debug: false,
      resources,
    })
    .then(() => runApp(i18n));
};
