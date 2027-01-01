const roles = {
  tank: { title: "Танки", main: "Мейн-танк", icon: "⬟" },
  damage: { title: "ДД", icon: "✹" },
  support: { title: "Саппорты", main: "Мейн-саппорт", icon: "✚" },
};

const mainHeroes = {
  tank: new Set(["Doctor Strange", "Magneto", "Groot", "Emma Frost", "Devil Dinosaur", "Dracula"]),
  support: new Set(["Cloak & Dagger", "Invisible Woman", "Luna Snow", "Rocket Raccoon", "Loki", "Jeff the Land Shark", "White Fox"]),
};

const teamNames = ["Команда Альфа", "Команда Омега"];

function shuffle(items, random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function isMain(hero, role) {
  return mainHeroes[role]?.has(hero.name) ?? false;
}

function draft(heroes, random = Math.random) {
  const pools = Object.keys(roles).map(role => ({
    role,
    heroes: heroes.filter(hero => hero.roles.includes(role)),
  }));
  // Deal four per role. Reject the whole deal if either team lacks a main
  // or if a multi-role hero appears in two slots.
  for (let attempt = 0; attempt < 10000; attempt++) {
    const groups = pools.map(({ role, heroes }) => {
      const picks = shuffle(heroes, random).slice(0, 4);
      return { role, picks };
    });
    if (new Set(groups.flatMap(group => group.picks)).size !== 12) continue;

    const teams = [0, 1].map(team => groups.map(({ role, picks }) => ({
      role,
      heroes: picks.slice(team * 2, team * 2 + 2),
    })));
    if (teams.every(team => team.every(group =>
      !roles[group.role].main || group.heroes.some(hero => isMain(hero, group.role))
    ))) return teams;
  }
  throw new Error("Не удалось собрать команды. Попробуйте перемешать ещё раз.");
}

function card(hero, role) {
  const main = isMain(hero, role);
  return `<article class="card">
    <div class="portrait"><img src="${hero.image}" alt=""></div>
    <div class="card-info"><span class="hero-name">${hero.name}</span>
      ${main ? `<span class="main-tag">${roles[role].main}</span>` : ""}
    </div>
  </article>`;
}

function renderTeams(teams) {
  document.querySelector("#teams").innerHTML = teams.map((team, index) => `
    <section class="team ${index === 0 ? "alpha" : "omega"}">
      <header class="team-head">
        <span class="sigil" aria-hidden="true">${index === 0 ? "Α" : "Ω"}</span>
        <h2>${teamNames[index]}</h2>
        <span class="team-size">6 / 6</span>
      </header>
      ${team.map(({ role, heroes }) => `<div class="role-group">
        <h3><span aria-hidden="true">${roles[role].icon}</span> ${roles[role].title}</h3>
        <div class="pair">${heroes.map(hero => card(hero, role)).join("")}</div>
      </div>`).join("")}
    </section>`).join('<div class="versus" aria-hidden="true">VS</div>');
}

function setup() {
  const status = document.querySelector("#status");
  const search = document.querySelector("#search");
  const dialog = document.querySelector("#roster-dialog");
  let teams;

  function roll(announce) {
    try {
      teams = draft(roster);
      renderTeams(teams);
      status.textContent = announce ? "Новые составы готовы" : "";
    } catch (error) {
      status.textContent = error.message;
    }
  }

  function renderRoster() {
    const query = search.value.trim().toLowerCase();
    const matches = roster.filter(hero => hero.name.toLowerCase().includes(query));
    document.querySelector("#hero-list").innerHTML = matches.map(hero => `
      <a class="roster-card" href="https://www.marvelrivals.com/heroes/${hero.id}/" target="_blank" rel="noopener">
        <img src="${hero.image}" alt="" loading="lazy"><span><strong>${hero.name}</strong>
        <small>${hero.roles.map(role => isMain(hero, role) ? roles[role].main : roles[role].title).join(" · ")}</small></span>
      </a>`).join("") || "<p>Герои не найдены.</p>";
  }

  document.querySelector("#hero-total").textContent = roster.length;
  document.querySelector("#roll").addEventListener("click", () => roll(true));
  document.querySelector("#open-roster").addEventListener("click", () => {
    renderRoster();
    dialog.showModal();
  });
  search.addEventListener("input", renderRoster);
  document.querySelector("#copy").addEventListener("click", async () => {
    if (!teams) return;
    const summary = teams.map((team, index) => [teamNames[index], ...team.map(({ role, heroes }) =>
      `${roles[role].title}: ${heroes.map(hero => hero.name + (isMain(hero, role) ? " ★" : "")).join(", ")}`
    )].join("\n")).join("\n\n");
    try {
      await navigator.clipboard.writeText(summary);
      status.textContent = "Составы скопированы";
    } catch {
      window.prompt("Скопируйте составы команд", summary);
    }
  });
  roll(false);
}

if (typeof document !== "undefined") setup();
