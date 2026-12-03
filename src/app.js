import * as yup from "yup";
import { proxy } from "valtio/vanilla";
import watch from "./view.js";

yup.setLocale({
  mixed: {
    required: "No puede estar vacío",
    notOneOf: "El RSS ya existe",
  },
  string: {
    url: "Debes ingresar una URL válida",
  },
});

const validate = (url, feeds) => {
  const addedUrls = feeds.map((feed) => feed.url);
  const schema = yup.string().trim().required().url().notOneOf(addedUrls);

  return schema.validate(url);
};

export default () => {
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

  watch(state, elements);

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
