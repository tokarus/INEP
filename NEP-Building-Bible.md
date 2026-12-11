# LOOM: Isekaiverse — BUILDING BIBLE
## Base → Town → Quest Chains (Ark / Conan Exiles Style)

**Canon lock — read first:**
- IP: LOOM: Isekaiverse. Project database: NEP (dev only, never player-facing).
- Naming: Every arc starts with `LOOM:` — LOOM: Seed (Game 1), LOOM: World (Game 2), LOOM: Ash, LOOM: IF, LOOM: Ex.
- Flow: ONE-DIRECTIONAL ONLY. Game 1 → Game 2. Game 2 does NOT feed back into Game 1. Game 2 does NOT affect Game 2 via feedback.
- Tech ceiling: Fantasy swords / sorcery, very early steampunk. NO guns. Zero mecha knowledge until player divulges.
- Series Bible Pieces 1-10 + Item Bible + Kingdom Bible + NPC Bible + Quest Bible apply. This Bible does NOT invent lore that breaks them.

---

## 1. CORE RULE — BASE LIKE ARK / CONAN EXILES

**Players can craft a base like in many survival crafting games. Take Ark: Survival Evolved or Conan Exiles as the example.**

- Place foundations, walls, roofs, doors, campfire, workbench, furnace, storage, beds — like Ark / Conan.
- Base is player-built, player-placed, on the shore / in the world generated from the Game 1 seed.
- Base starts as a camp / shelter. It does NOT start as a town.
- Base crafting uses resources from the shore / world seed (wood, stone, fiber, herb, copper, etc.). If the seed does not have that resource on that shore, you cannot craft with it there — you must find / trade / travel for it.
- Building mechanics are survival-crafting, not creative-mode. Costs, time, and resources apply. No free placement.

---

## 2. BASE → TOWN — POPULATION OVER 10

**To expand a base into a town you have to recruit villagers and raise the population to 100 people. To expand a town into a city you have to raise the population to 1000 minimum.**

- **Base:** 0–99 people (player + villagers). Still a base. Player does most work.
- **Town threshold:** **Population >= 100** (100+ people including player).
  - Count: Player + villagers who have moved in and live there. Visitors / traders / passing NPCs do NOT count. Only residents count.
  - Once population >= 100, base becomes a town. Town unlocks: town quests, town seed (Section 3), town growth, kingdom attention, trade routes.
  - If population drops back below 100 (villagers leave / die / are driven off), town drops back to base. Town seed pauses, does NOT delete. If population goes back to >= 100, town resumes from paused seed, not from scratch.
- **City threshold:** **Population >= 1000 minimum** (1000+ people including player).
  - Once population >= 1000, town becomes a city. City unlocks: city quests, city seed (town seed upgraded), city growth, kingdom-level attention, trade routes, larger buildings, walls, markets, districts.
  - If population drops back below 1000, city drops back to town. City seed pauses, does NOT delete. If population goes back to >= 1000, city resumes from paused seed.
  - City is NOT a kingdom. Kingdom is separate (Kingdom Bible, max 4 kingdoms per world). A city can become a kingdom capital, join a kingdom, or become a new kingdom only via Kingdom rules, not just by population.
- **Birth and death rates are determined by LOCATION CONDITIONS, not player actions unless a quest says otherwise. NPCs have their own lives.**
- **Location determines rates, not player.** Birth rate and death rate for a base / town / city are set by WHERE it is, not by what the player does.
  - Location conditions = shore / biome, water, food availability in that location, climate, safety / enemies in that location, disease in that location, resources in that location, nearby kingdoms / ruins / mecha sites in that location.
  - Example: A base in a fertile forest with clean water, mild climate, few enemies → high birth rate, low death rate — even if player does nothing.
  - Example: A base in a rocky, dry, enemy-heavy shore with no water → low birth rate, high death rate — even if player tries to help, unless a quest says otherwise.
  - Example: A base in a swamp with disease → high death rate from disease, no matter how many houses player builds, unless a quest says "Cure the Swamp Disease" and player completes it.
- **Player actions do NOT change birth / death rates, unless a quest says otherwise.**
  - Building a house does NOT raise birth rate by itself. Building a farm does NOT raise birth rate by itself. Giving food does NOT raise birth rate by itself.
  - ONLY if a quest explicitly says "Do X → birth rate changes" / "Do Y → death rate changes" does player action change the rate. Example quest: "Build a Well in the Dry Shore → death rate -20% because water is now available." Example quest: "Clear the Wolf Den → death rate -30% because enemies are gone." If no quest says it, player action does NOT change the rate.
  - Player CAN still recruit, house, feed, defend — those effect population count (who moves in / who stays / who leaves), but they do NOT effect the underlying birth / death RATE for that location. Rate is location, count is player + NPC lives.
- **NPCs have their own lives.**
  - NPCs are NOT waiting for player orders. They have their own lives: they eat, sleep, work, help each other (Section 4 autonomy), fall in love, have children, get sick, get old, die — on their own, from location conditions + their own seed.
  - Player is NOT their manager. Player is a resident / leader who can give quests / ask for help, but NPCs live even if player never talks to them. A blacksmith will still forge, a farmer will still farm, a couple will still have a child, because that's their life, not because player told them to.
  - NPC lives are logged in their villager seed: `actions`, `daysThere`, `born`, `died`, `children`, etc. That log is the town history.
- **Birth rates move along just like plant growth rates do — NPCs live life even when you are OFFLINE.**
  - Same rule as plant growth: plants grow when you are offline, based on time + location. NPCs live when you are offline, based on time + location.
  - When player logs out / closes game, time still passes for the town. On next login, game calculates: `timeOffline` × `location birth rate` = births that happened offline, `timeOffline` × `location death rate` = deaths that happened offline.
  - Example: Player is offline 30 days. Location has 2 pregnancies in progress. On login: those 2 births complete (if their month is up), 0-1 deaths from location death rate, population updated, new children have villager seeds, dead villagers are archived. You do NOT come back to +30 births.
  - Offline births / deaths are NOT player actions. They are location + time. Player comes back to a town that lived without them — new babies, dead elders, new houses built by NPCs helping each other, new quest chains spawned from autonomy while player was gone.
  - Offline cap: Same as plants — offline growth is capped / logged, not infinite. If player is offline 30 days, town does NOT become 1000 people overnight. Location rate × time, with cap per location, and town seed stores last calculated time so it does not double-count.
- **Do NOT speed up birth or death rates too much. A birth takes AT MOST one real-world month to complete.**
  - **Birth is slow, in real-world time.** A birth is NOT instant, NOT minutes, NOT hours, NOT game-days that pass in seconds. From the time a pregnancy / birth process starts in the town, it takes **up to 1 real-world month (30 real days) to complete**. It can complete sooner than a month if location conditions are good, but it NEVER takes longer than a month, and it NEVER completes instantly.
  - Example: Mira becomes pregnant on Dec 1 real-world time. Birth completes by Jan 1 real-world time at the latest. It does NOT complete on Dec 2 because player slept / fast-forwarded / was offline 3 days. It takes real time.
  - **Why:** NPCs live real lives, like plants grow in real time. If births were fast, a town of 100 would become 1000 in a week. That breaks the 100 / 1000 thresholds. Slow births keep town → city meaningful.
  - **Birth rate cap:** Location birth rate is capped so births are rare, not constant. A small town does NOT have 10 births a day. A town of 100 might have 1-3 births per real month, depending on location. A city of 1000 might have more, but still per real month, not per day. Exact number comes from location conditions + town seed, but NEVER faster than: 1 birth per real month per pregnancy, and pregnancies themselves are limited by location + NPC lives.
  - **Death rate cap:** Same rule — do NOT speed up deaths. Deaths are slow, in real-world time, from location conditions. NPCs do NOT die every day from old age / disease unless location is extreme and a quest says so. A normal location might have 0-2 deaths per real month. A harsh location might have more, but still per real month, not per day. No mass die-offs from time passing alone.
  - **Offline does NOT speed it up.** Being offline does NOT make births finish faster. Offline calculation uses REAL time passed, not game time fast-forwarded. If you are offline 3 days, a birth that needs 30 days is still only 3/30 done. If you are offline 30 days, it completes. If you are offline 60 days, you get the births that were in progress, not 60 days worth of new pregnancies stacked on top of each other. Pregnancies start from NPC lives + location, not from time passing alone.
  - **Game time ≠ real time for births / deaths.** Even if game has day / night cycles, fast travel, sleeping to skip to morning — those do NOT fast-forward births / deaths. Births / deaths run on real-world clock (30 days max per birth), not game clock. Sleeping 10 times does NOT make 10 births happen.
  - **Then it takes the child a year to no longer be a toddler.**
    - **Toddler stage = 1 real-world year.** After birth completes (up to 1 real month), the child is a toddler for **1 real-world year**. It does NOT grow out of toddler in days, weeks, or game-days. It takes a full real year.
    - Example: Born Jan 1 real-world time -> no longer a toddler until Jan 1 next real-world year. On Jan 1 next year, child moves from toddler -> child.
    - **Toddler = cannot work.** Toddler does NOT do full tasks, does NOT help with autonomy tasks like an adult, does NOT count as a worker. Toddler can be carried, fed, kept safe - that's it. Toddler still counts as a resident for population (born = +1 population), but does NOT count as a worker.
    - **Toddler lives offline too.** Like births, toddler aging runs on real-world clock, not game clock. Sleeping / fast travel / being offline does NOT make toddler grow faster. Offline 30 days = toddler is 30 days older, not grown up.
    - **Then child is another year.** After toddler (1 year), child stage is **another 1 real-world year**. So: Birth (up to 1 real month) -> Toddler (1 real year) -> Child (another 1 real year) = ~2 years + 1 month real-world time from birth to end of child stage.
    - Example: Born Jan 1 Year 1 -> Toddler until Jan 1 Year 2 -> Child until Jan 1 Year 3 -> Then youth / young adult, aging slows after that.
    - **Child = small tasks only.** Child can help with small tasks (autonomy), learn skills from adults, carry light things, watch / learn, but still does NOT work full tasks until grown. Child still counts as resident, not as full worker.
    - **Then slow age progression down after that.**
      - After child stage ends (~2 years + 1 month after birth), age progression **slows down**. The child does NOT keep growing at toddler / child speed. Growth / aging becomes slower, more normal, long-term.
      - **In-world explanation:** The levels a person achieves as they mature **slows the aging process to a more normal rate**.
        - As a person matures, they gain levels (skills, experience, goddess skill, jobs, quests — per NPC Bible / Quest Bible). Each level achieved slows aging a little more.
        - Toddler / child have few / no levels, so they age / grow fast (1 year per stage). Once they start gaining levels as they mature, leveling slows aging down to a more normal rate — like a normal person aging, not a game character leveling up in days.
        - Higher level = slower aging. A high-level elder ages very slowly. A low-level adult ages at a more normal rate. A toddler / child with no levels ages fast through toddler / child stages, then slows once levels start stacking.
        - This is NOT immortality. Levels slow aging, they do NOT stop it. Elders still get old, still die from old age / location / quest — just slower, over real years, not game-days.
      - **What it means for town:** After child stage, NPCs do NOT become elders in a few months. Adult life is long. A villager recruited at adult age will live for many real years, gain levels, age slowly, teach children, and die slowly — not cycle through in weeks. That keeps 100 / 1000 population stable, not churning.
      - **Quest exception still applies, but capped:** ONLY a quest that explicitly says it changes aging / levels can change aging speed, and even then it cannot make aging instant, skip toddler / child stages, or make someone immortal. Quest can grant levels (skill, experience) -> aging slows a little more, still within slow / real-world cap.
    - **Full lifecycle, slow, real-world time:**
      ```
      Birth process: up to 1 real month to complete
      -> Toddler: 1 real year (cannot work)
      -> Child: another 1 real year (small tasks only, learns)
      -> Youth / Young Adult: aging SLOWS DOWN after child stage - levels gained as they mature slow aging to a more normal rate
      -> Adult / full villager: can work full tasks, can have children, generates full villager seed, aging slow, levels slow aging further
      -> Elder: old, slower, can still help / teach, death rate from old age is location + age + level (higher level = slower aging), slow
      -> Death: from old age / location / quest, archived, not deleted
      ```
    - **Why slow:** If toddlers grew up in days, you'd have infinite workers in a week. Slow toddler -> child -> adult keeps 100 / 1000 thresholds meaningful, and makes each child matter. A child born today is not a worker tomorrow. It's a toddler for a year, then a child for another year, then aging slows once levels start stacking, then an adult.
    - **Quest exception still applies, but capped:** ONLY a quest that explicitly says it changes aging / growth can change it, and even then it cannot make a toddler grow instantly or skip toddler stage. Quest can help toddler (food, safety, healer) -> toddler stays healthy, but still takes a year to no longer be a toddler.
  - **Quest exception still applies:** ONLY a quest that explicitly says "birth rate changes" / "death rate changes" can change the rate, and even then it cannot make a birth instant or make a birth take longer than a month. Quest can make location better (well, cure disease, clear enemies) → birth rate goes up a little / death rate goes down a little, still within the slow / real-month cap. Quest can NOT say "all births instant" or "all deaths instant".

- **Net population formula (unchanged, but rates are location):**
  - Population = Starting residents + Recruited + Born (location birth rate × time, online + offline) - Died (location death rate × time, online + offline) - Left / Driven Off.
  - Player can affect: Recruited (who joins), Left (who leaves because of quests / player choices). Player cannot affect: Birth rate, Death rate — unless a quest says otherwise.

**Recruiting villagers:** Recruit from shore / world / kingdoms / quests. Villagers have NPC Bible tiers T0–T4, skills, needs, and bloodline. Not all NPCs will join. Some need a quest, a house, food, safety, or a reason tied to old-man history / goddess / seed.
- **Houses / beds:** Each villager needs a bed / house / shelter in the base to count as resident. No bed = visitor, not resident. No free population from beds alone — villager must choose to move in.

---

## 3. VILLAGER SEEDS — TIME THERE TRACKS HOW TOWN GROWS

**Once they move there the villagers generate a seed that keeps track of their time there, so their actions effect how the town grows.**

- Each villager who moves in generates a **villager seed**:
  ```js
  villagerSeed = {
    villagerId: "villager_001",
    name: "Mira",
    tier: "T2",
    skill: "Blacksmith",
    movedIn: "Day 12",
    daysThere: 0, // increments each day they live there
    actions: [], // log of what they did each day
    townSeed: "nep-town-..." // linked to town seed
  }
  ```
- **Town seed** = combined seed from all villager seeds + base seed + world seed:
  ```js
  townSeed = {
    worldSeed: "nep-8f3a-...",
    baseSeed: "nep-base-...",
    villagers: [villagerSeed_001, villagerSeed_002, ...],
    population: 12,
    daysSinceTown: 0,
    growth: { buildings: 0, farms: 0, workshops: 0, happiness: 0, defense: 0 }
  }
  ```
- **Time matters:** `daysThere` increments each day a villager lives there. Longer they stay, more they know, more they build, more the town grows. A villager who just arrived does NOT grow the town like a villager who has been there 30 days.
- **Actions effect growth:** What a villager DOES changes how the town grows. Examples:
  - Blacksmith works 10 days → town gains +Forge, unlocks better tools, unlocks "Craft Copper Sword" quest.
  - Farmer works 10 days → town gains +Farm, food surplus, population can grow faster.
  - Hunter works 10 days → town gains +Food +Leather, unlocks "Hunt Wolf" quest chain.
  - Villager is idle / unhappy / starving 10 days → town loses growth, happiness drops, villagers may leave.
- **Town seed locks once applied** (per Series Bible). Town seed updates ONLY on player progress or new player interaction. It does NOT change on its own while player is away, except for logged villager actions that happened while player was in that world.
- **Town seed goes to developer pool?** NO — town seed is for THAT Game 2 world only. It does NOT become a Game 1 seed. One-directional only: Game 1 → Game 2. Town seeds do NOT feed back to Game 1.

---

## 4. AUTONOMY — IF THEY CAN'T DO ONE TASK, HELP ANOTHER

**Give them a degree of autonomy in tasking so that if they cant perform one action they try to help another NPC with a task, potentially spawning a quest chain in the process.**

- Villagers are NOT robots on a fixed loop. They have a task list, in priority order, and autonomy to switch.
- **Autonomy rule:**
  1. Villager tries their assigned task (e.g. Blacksmith: "Forge Copper Sword").
  2. If they CANNOT perform it — missing resource, missing tool, missing skill, blocked path, too tired, too hungry — they do NOT stand idle.
  3. They look for another NPC who needs help with a task they CAN do.
  4. They help that NPC. That help changes the town, and may spawn a quest chain.

- **Example — Autonomy → Help → Quest Chain:**
  ```
  Day 14: Mira (Blacksmith) tries "Forge Copper Sword" — FAIL: no copper.
  Mira looks around: Tomas (Farmer) needs help "Harvest Wheat" — Mira CAN help (has hands, has time).
  Mira helps Tomas harvest. Wheat surplus +10.
  Tomas: "Thanks, Mira. Now I have wheat, but I need stone to build a mill."
  → Spawns quest chain: "Build a Mill" → "Find Stone" → "Recruit a Miner" → "Mill Built, Town +Food"
  Player gets quest: "Mira Helped Tomas — Now Tomas Needs Stone"
  ```
- **Example — Autonomy → Help → Different Quest:**
  ```
  Day 20: Tomas (Farmer) tries "Plant Wheat" — FAIL: no seeds.
  Tomas helps Mira (Blacksmith) "Gather Wood for Forge" — CAN help.
  While gathering wood, Tomas finds a ruined wall with a crest matching old-man history.
  → Spawns quest chain: "Who Built This Wall?" → "Explore the Ruin" → "Find the Letter"
  Player gets quest: "Tomas Found a Crest While Helping Mira"
  ```
- **Autonomy degree:** Villagers can switch tasks, help others, and suggest quests. They CANNOT: leave town without player permission, start wars, divulge mecha tech, build mecha, or change town seed on their own. Player is still the leader. Villagers help, they don't rule.
- **Autonomy + Seed:** Every help action is logged in that villager's `villagerSeed.actions`. That log effects town growth (Section 3). A town where villagers help each other grows faster / happier than a town where villagers stand idle when blocked.

---

## 5. QUEST CHAINS FROM BUILDING / AUTONOMY

**Building + autonomy can spawn quest chains. This is how town quests are made.**

- Quest chains from building are generated FROM seeds: town seed + villager seed + world seed + old-man history + goddess/skill. Same rule as Quest Bible Section 13: if seed doesn't support it, quest doesn't exist.
- **Chain triggers:**
  - Villager cannot do task → helps another → helper finds something / needs something → quest chain spawns.
  - Town reaches population milestone (100, 200, 500, 1000, etc.) → quest chain spawns: "Town Needs a Wall", "Town Needs a Well", "Town Needs a Market".
  - Town growth unlocks new building (Forge, Mill, Market) → quest chain spawns to build / staff it.
  - Villager has been there X days → quest chain spawns: "Mira Wants a Better Forge", "Tomas Wants a Farm Expansion".
- **Quest chain structure:** Same as Quest Bible — Mass Effect-style 3-act for majority, fetch allowed as minority, fetch-chain inside missions allowed.
  - Act 1: Villager needs help / found something.
  - Act 2: Choice: help / ignore / use for own gain — choice effects town growth + villager happiness.
  - Act 3: Consequence: town grows / villager leaves / new building unlocks / new quest spawns.
- **Example full chain — Base → Town:**
  ```
  Chain: "From Base to Town"
  1. "Recruit 3 Villagers" — Find 3 NPCs who will move in. Reward: +Beds, +Food.
  2. "Build 3 Houses" — Build houses for them. Reward: +Population.
  3. "Reach Population 100" — Recruit + house + keep births > deaths until population >= 100. Reward: Base becomes Town, town seed created.
  3b. "Reach Population 1000" — Keep growing town until population >= 1000. Reward: Town becomes City, city seed created.
  4. "First Town Quest" — Villager cannot do task → helps another → spawns "Build a Mill" chain.
  ```

---

## 6. BUILDING RULES (HERMES / GENERATOR MUST FOLLOW)

1. **Base = Ark / Conan style.** Foundations, walls, roofs, doors, campfire, workbench, furnace, storage, beds. Costs + time + resources. No creative-mode free placement.
2. **Town threshold = population >= 100. City threshold = population >= 1000 minimum.** Only residents count. Need bed + choose to move in. Drop below 100 = back to base, town seed pauses. Drop below 1000 = back to town, city seed pauses. Birth rates add, death rates subtract — net population matters, not just total recruited.
3. **Every resident villager generates a villager seed.** Seed tracks `daysThere` + `actions`. Actions effect town growth. Longer stay = more growth.
4. **Autonomy is mandatory.** If villager cannot do assigned task, they MUST try to help another NPC with a task they CAN do, not stand idle. Help must be logged in villager seed.
5. **Help can spawn quest chains.** Quest chains from building / autonomy must be generated FROM seeds (town + villager + world + old-man + goddess), with seed source stored, like Quest Bible Section 13.
6. **Villagers cannot divulge mecha, build mecha, start wars, or leave town without player permission.** Player is leader. Villagers help, they don't rule.
7. **Town seeds are Game 2 only.** Town seeds do NOT feed back to Game 1. One-directional only: Game 1 → Game 2.
8. **Town seed locks once applied.** Updates only on player progress or new player interaction.

**Hermes Prompt — Add Building: Base → Town + Villager Seeds + Autonomy (one prompt, stop after, AFTER quest generator):**
> Working dir is F:\epicprojs\nep. Read game.js first.
> Add building per Building Bible Sections 1-6. Do NOT change button wiring. Do NOT change splash hide. Do NOT change seed pipeline. Do NOT change quest generator. Do NOT add feedback functions.
> Add: `makeVillagerSeed(villager)` returning { villagerId, name, tier, skill, movedIn, daysThere: 0, actions: [] }, `makeTownSeed(worldSeed, villagers)` returning { worldSeed, villagers, population, daysSinceTown: 0, growth: {} }, `tryVillagerTask(villager, townSeed)` that tries assigned task, if cannot perform (missing resource/tool/skill), finds another NPC who needs help with a task they CAN do, helps them, logs action in villagerSeed.actions, and returns questChain or null if help spawns one.
> Add: town threshold check `if (population >= 100) base becomes town, create townSeed; if (population >= 1000) town becomes city, upgrade to citySeed; else base stays base. Population = residents + born - died - left. Births: max 1 real month per birth, slow rates, no fast-forward. Deaths: slow, per real month, no fast-forward.`.
> Verify after: list game.js size, show `makeVillagerSeed` + `makeTownSeed` + `tryVillagerTask` exist, show one example: Blacksmith cannot forge (no copper) → helps Farmer harvest → spawns "Build a Mill" quest chain.
> Stop after this step. If any step fails, report ERROR and list steps up to problem.
