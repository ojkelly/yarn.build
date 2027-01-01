// Theme toggle. The initial theme is set by the inline script in <head>.
const root = document.documentElement;
const themeButton = document.querySelector("#theme");

const showTheme = () => {
  const label =
    root.dataset.theme === "light"
      ? "Switch to dark theme"
      : "Switch to light theme";

  themeButton.setAttribute("aria-label", label);
  themeButton.title = label;
};

themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("theme", root.dataset.theme);
  showTheme();
});

showTheme();

// Copy buttons on the install command and every code block.
const addCopyButton = (container, getText) => {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "copy";
  button.textContent = "copy";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(getText());
      button.textContent = "copied";
    } catch {
      button.textContent = "failed";
    }
    setTimeout(() => (button.textContent = "copy"), 1500);
  });
  container.append(button);
};

// Syntax highlighting for the three languages on the page. Each rule list is
// tried in order at every position of a line; text no rule matches is left
// plain.
const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const RULES = {
  shell: [
    ["comment", /\s#.*$/y],
    ["var", /(?<=^|\s)[A-Z_]+=\S*/y],
    ["cmd", /(?<=^|\s)(?:yarn|RUN|env)(?=\s|$)/y],
    ["flag", /(?<=\s)--?[\w-]+/y],
    ["str", /https?:\/\/\S+/y],
  ],
  json: [
    ["key", /"[^"]*"(?=\s*:)/y],
    ["str", /"[^"]*"/y],
    ["lit", /\b(?:true|false|null|-?\d+(?:\.\d+)?)\b/y],
  ],
  yaml: [
    ["comment", /(?<=^|\s)#.*$/y],
    ["key", /(?<=^\s*(?:- )?)[\w.@-]+(?=:)/y],
    ["str", /'[^']*'|"[^"]*"/y],
    ["lit", /(?<=:\s+)(?:true|false|\d+)(?=\s|$)/y],
  ],
};

const highlightLine = (line, rules) => {
  let html = "";
  let plain = "";
  let at = 0;

  while (at < line.length) {
    const hit = rules.find(([, pattern]) => {
      pattern.lastIndex = at;
      return pattern.test(line);
    });

    if (hit) {
      const [kind, pattern] = hit;
      const token = line.slice(at, pattern.lastIndex);

      html += escapeHtml(plain) + `<span class="tok-${kind}">${escapeHtml(token)}</span>`;
      plain = "";
      at = pattern.lastIndex;
    } else {
      plain += line[at];
      at += 1;
    }
  }

  return html + escapeHtml(plain);
};

// In shell blocks, `# ...` comments are left out of the copied text, because
// an interactive zsh would pass them to the command.
const COMMENT = /(\s)(#.*)$/gm;

for (const pre of document.querySelectorAll("pre")) {
  const code = pre.querySelector("code") ?? pre;
  const isShell = code.classList.contains("shell");
  const text = isShell ? code.textContent.replace(COMMENT, "").trim() : code.textContent;
  const language = Object.keys(RULES).find((name) => code.classList.contains(name));

  if (language) {
    code.innerHTML = code.textContent
      .split("\n")
      .map((line) => highlightLine(line, RULES[language]))
      .join("\n");
  }

  // the button sits outside the scrolling <pre> so it stays in place
  const block = document.createElement("div");

  block.className = "code-block";
  pre.replaceWith(block);
  block.append(pre);
  addCopyButton(block, () => text);
}

for (const install of document.querySelectorAll(".install")) {
  const code = install.querySelector("code");

  addCopyButton(install, () => code.textContent);
}

// Mobile menu: the sidebar opens as a panel above the sections button.
const sidebar = document.querySelector(".sidebar");
const menuButton = document.querySelector("#menu");

const setMenu = (open) => {
  sidebar.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
};

menuButton.addEventListener("click", () =>
  setMenu(!sidebar.classList.contains("open")),
);
sidebar.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("click", (event) => {
  if (!sidebar.contains(event.target) && !menuButton.contains(event.target)) {
    setMenu(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Scroll-spy: mark the last section whose top has reached the top of the view.
const sections = [...sidebar.querySelectorAll("a")]
  .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
  .filter(({ section }) => section !== null);
const OFFSET = 60;
let frame = 0;

const markCurrent = () => {
  frame = 0;

  // the last sections can be too short to reach the top of the view
  const atBottom =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const passed = sections.filter(
    ({ section }) => section.getBoundingClientRect().top <= OFFSET,
  );
  // at the bottom, prefer a linked section that is on screen
  const linked = sections.find(
    ({ link, section }) =>
      link.hash === location.hash && section.getBoundingClientRect().top < innerHeight,
  );
  const current = atBottom
    ? (linked ?? sections.at(-1))
    : (passed.at(-1) ?? sections[0]);

  for (const entry of sections) {
    entry.link.setAttribute("aria-current", String(entry === current));
  }
};

addEventListener(
  "scroll",
  () => {
    if (frame === 0) frame = requestAnimationFrame(markCurrent);
  },
  { passive: true },
);
markCurrent();

// Latest release above the install command. The page ships with the release
// current when it was built; GitHub's API replaces it with the newest.
const releaseLink = document.querySelector("#release-link");
const releaseDate = document.querySelector("#release-date");

fetch("https://api.github.com/repos/ojkelly/yarn.build/releases/latest")
  .then((response) => {
    if (!response.ok) throw new Error(`GitHub API answered ${response.status}`);
    return response.json();
  })
  .then((release) => {
    const date = release.published_at.slice(0, 10);

    releaseLink.textContent = release.tag_name;
    releaseLink.href = release.html_url;
    releaseDate.textContent = date;
    releaseDate.dateTime = date;
  })
  .catch((error) => console.warn("latest release: keeping the built-in one", error));
