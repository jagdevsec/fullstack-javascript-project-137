const getText = (element, selector) => element.querySelector(selector)?.textContent.trim() ?? "";

const parseItem = (item) => ({
  title: getText(item, "title"),
  link: getText(item, "link"),
  description: getText(item, "description"),
});

// Pure function: turns the RSS XML string into plain data, or throws a parsing error.
export default (xml) => {
  const document = new DOMParser().parseFromString(xml, "application/xml");
  const channel = document.querySelector("rss > channel");

  if (document.querySelector("parsererror") || !channel) {
    const error = new Error("Invalid RSS");
    error.isParsingError = true;
    throw error;
  }

  return {
    title: getText(channel, ":scope > title"),
    description: getText(channel, ":scope > description"),
    items: [...channel.querySelectorAll("item")].map(parseItem),
  };
};
