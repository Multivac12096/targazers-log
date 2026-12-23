const repositoryList = document.querySelector("#repository-list");
const statusMessage = document.querySelector("#status");

async function loadStarredRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load events.json (${response.status})`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("events.json must contain a list of repositories");
    }

    for (const repository of repositories) {
      const item = document.createElement("li");
      item.className = "repository";

      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.append(link);

      if (repository.description) {
        const description = document.createElement("p");
        description.textContent = repository.description;
        item.append(description);
      }

      if (repository.starredAt) {
        const date = document.createElement("time");
        date.dateTime = repository.starredAt;
        date.textContent = `Starred on ${repository.starredAt}`;
        item.append(date);
      }

      repositoryList.append(item);
    }

    statusMessage.textContent = repositories.length
      ? ""
      : "No starred repositories to show.";
    statusMessage.hidden = repositories.length > 0;
  } catch (error) {
    console.error("Failed to load starred repositories:", error);
    statusMessage.textContent = "Unable to load starred repositories.";
  }
}

loadStarredRepositories();
