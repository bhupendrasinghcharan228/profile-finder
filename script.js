const form = document.getElementById("search-form");
const input = document.getElementById("username-input");
const statusMsg = document.getElementById("status-msg");
const profileCard = document.getElementById("profile-card");
const themeToggle = document.getElementById("theme-toggle");

// Dark / Light Mode Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "🌙 Dark Mode" : "☀️ Light Mode";
});

// Fetch GitHub User & Repos
async function fetchGitHubProfile(username) {
  statusMsg.textContent = "Loading...";
  profileCard.classList.add("hidden");

  try {
    const userRes = await fetch(`https://github.com{username}`);
    if (!userRes.ok) throw new Error("User not found! Check username.");
    const user = await userRes.json();

    const repoRes = await fetch(
      `https://github.com{username}/repos?sort=updated&per_page=5`
    );
    const repos = await repoRes.json();

    renderProfile(user, repos);
    statusMsg.textContent = "";
  } catch (err) {
    statusMsg.textContent = err.message;
  }
}

function renderProfile(user, repos) {
  document.getElementById("avatar").src = user.avatar_url;
  document.getElementById("name").textContent = user.name || user.login;
  const usernameEl = document.getElementById("username");
  usernameEl.textContent = `@${user.login}`;
  usernameEl.href = user.html_url;
  document.getElementById("bio").textContent = user.bio || "No bio available.";
  document.getElementById("joined-date").textContent = `Joined: ${new Date(
    user.created_at
  ).toDateString()}`;

  document.getElementById("repos-count").textContent = user.public_repos;
  document.getElementById("followers-count").textContent = user.followers;
  document.getElementById("following-count").textContent = user.following;

  const reposList = document.getElementById("repos-list");
  reposList.innerHTML = "";

  repos.forEach((repo) => {
    const link = document.createElement("a");
    link.href = repo.html_url;
    link.target = "_blank";
    link.className = "repo-item";
    link.innerHTML = `
      <span>${repo.name}</span>
      <span class="repo-lang">${repo.language || "Code"}</span>
    `;
    reposList.appendChild(link);
  });

  profileCard.classList.remove("hidden");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = input.value.trim();
  if (username) fetchGitHubProfile(username);
});

// Default load with your profile
fetchGitHubProfile("bhupendrasinghcharan228");
