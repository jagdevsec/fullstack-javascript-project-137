import * as yup from "yup";
import axios from "axios";
import i18next from "i18next";
import uniqueId from "lodash/uniqueId.js";
import { proxy } from "valtio/vanilla";
import resources from "./locales/index.js";
import parse from "./parser.js";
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

const requestTimeout = 10000;
const updateInterval = 5000;

const buildProxyUrl = (url) => {
  const proxyUrl = new URL("https://allorigins.hexlet.app/get");
  proxyUrl.searchParams.set("disableCache", "true");
  proxyUrl.searchParams.set("url", url);

  return proxyUrl.toString();
};

const validate = (url, feeds) => {
  const addedUrls = feeds.map((feed) => feed.url);
  const schema = yup.string().trim().required().url().notOneOf(addedUrls);

  return schema.validate(url);
};

const loadFeed = (url) =>
  axios
    .get(buildProxyUrl(url), { timeout: requestTimeout })
    .then((response) => parse(response.data.contents));

const getErrorKey = (error) => {
  if (error.name === "ValidationError") {
    return error.message;
  }
  if (error.isParsingError) {
    return "errors.invalidRss";
  }
  if (axios.isAxiosError(error)) {
    return "errors.network";
  }

  return "errors.unknown";
};

const buildPosts = (items, feedId) =>
  items.map((item) => ({ ...item, id: uniqueId("post_"), feedId }));

const addFeed = (state, url, { title, description, items }) => {
  const feedId = uniqueId("feed_");
  state.feeds.unshift({ id: feedId, url, title, description });
  state.posts.unshift(...buildPosts(items, feedId));
};

const updateFeed = (state, feed) =>
  loadFeed(feed.url).then(({ items }) => {
    const knownLinks = new Set(state.posts.map((post) => post.link));
    const newItems = items.filter((item) => !knownLinks.has(item.link));

    if (newItems.length > 0) {
      state.posts.unshift(...buildPosts(newItems, feed.id));
    }
  });

// A new check starts only after the previous one finishes, so slow responses never pile up.
const watchForUpdates = (state) => {
  const updates = state.feeds.map((feed) => updateFeed(state, feed).catch(() => null));

  return Promise.all(updates).finally(() => {
    setTimeout(() => watchForUpdates(state), updateInterval);
  });
};

const runApp = (i18n) => {
  const elements = {
    form: document.querySelector(".rss-form"),
    input: document.querySelector("#url-input"),
    submit: document.querySelector('.rss-form [type="submit"]'),
    feedback: document.querySelector(".feedback"),
    feeds: document.querySelector(".feeds"),
    posts: document.querySelector(".posts"),
    modal: {
      dialog: document.querySelector(".modal"),
      title: document.querySelector(".modal-title"),
      body: document.querySelector(".modal-body"),
      link: document.querySelector(".full-article"),
    },
  };

  const state = proxy({
    form: {
      status: "filling",
      error: null,
    },
    feeds: [],
    posts: [],
    // Reading state belongs to the interface, not to the posts downloaded from the feed.
    ui: {
      seenPostIds: [],
      modalPostId: null,
    },
  });

  watch(state, elements, i18n);
  watchForUpdates(state);

  const markAsSeen = (postId) => {
    if (!state.ui.seenPostIds.includes(postId)) {
      state.ui.seenPostIds.push(postId);
    }
  };

  elements.posts.addEventListener("click", (event) => {
    const { id } = event.target.dataset;
    if (!id) {
      return;
    }

    markAsSeen(id);
    if (event.target.matches("button")) {
      state.ui.modalPostId = id;
    }
  });

  // "submit" comes from the Cerrar button right away; "close" also covers the Escape key.
  const closeModal = () => {
    state.ui.modalPostId = null;
  };
  elements.modal.dialog.addEventListener("submit", closeModal);
  elements.modal.dialog.addEventListener("close", closeModal);

  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = new FormData(event.target).get("url").trim();

    state.form.status = "sending";
    state.form.error = null;

    validate(url, state.feeds)
      .then(() => loadFeed(url))
      .then((feed) => {
        addFeed(state, url, feed);
        state.form.status = "success";
      })
      .catch((error) => {
        state.form.error = getErrorKey(error);
        state.form.status = "failed";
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
