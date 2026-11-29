const repositoryList = document.querySelector("#repository-list");
const statusMessage = document.querySelector("#status");

function createRepositoryItem(repository) {
  const item = document.createElement("li");
  item.className = "repository";

  const heading = document.createElement("h2");
  const link = document.createElement("a");
  const url = new URL(repository.url);

  if (url.protocol !== "https:") {
    throw new Error(`Unsupported repository URL: ${repository.url}`);
  }

  link.href = url.href;
  link.textContent = repository.repository;
  heading.append(link);

  const description = document.createElement("p");
  description.textContent = repository.description;

  const date = document.createElement("time");
  date.dateTime = repository.starred_at;
  date.textContent = `Starred ${new Date(repository.starred_at).toLocaleDateString()}`;

  item.append(heading, description, date);

  if (repository.language) {
    const language = document.createElement("span");
    language.className = "language";
    language.textContent = repository.language;
    item.append(language);
  }

  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Could not load events.json (${response.status})`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("events.json must contain a list of repositories");
    }

    repositoryList.replaceChildren(...repositories.map(createRepositoryItem));
    statusMessage.textContent = repositories.length
      ? ""
      : "No starred repositories yet.";
  } catch (error) {
    console.error("Unable to load starred repositories.", error);
    statusMessage.textContent =
      "Could not load starred repositories. Please try again later.";
  }
}

loadRepositories();
