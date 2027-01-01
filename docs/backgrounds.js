// The hero background: the build in the demo recording drawn as a Gantt chart
// of its 16 lanes. The bars come from the cast file and the playhead follows
// the player, so the chart and the terminal show the same moment.
(() => {
  const root = document.documentElement;
  const hero = document.querySelector(".hero");
  const player = document.querySelector("asciinema-player");

  const canvas = document.createElement("canvas");
  canvas.className = "bg-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  const ctx = canvas.getContext("2d");

  const probe = document.createElement("span");
  probe.hidden = true;
  document.body.append(probe);

  let W = 0;
  let H = 0;
  let column = { l: 0, r: 0 };
  const lines = { top: 0, height: 20 };
  let colors = {};
  let mono = "monospace";

  const readColor = (name) => {
    probe.style.color = `var(${name})`;
    return getComputedStyle(probe).color.match(/[\d.]+/g).slice(0, 3).map(Number);
  };
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

  const measure = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = root.clientWidth;
    H = hero.offsetHeight + 200;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const showcase = document.querySelector(".showcase").getBoundingClientRect();
    column = { l: showcase.left, r: showcase.right };

    // one lane per line of the hero's body text, on the same grid as its lines
    const lede = document.querySelector(".hero .lede");
    const ledeTop = lede.getBoundingClientRect().top + scrollY;
    lines.height = parseFloat(getComputedStyle(lede).lineHeight);
    lines.top = ledeTop - Math.floor((ledeTop - 40) / lines.height) * lines.height;
    colors = { text: readColor("--text"), accent: readColor("--accent"), muted: readColor("--muted") };
    mono = getComputedStyle(root).getPropertyValue("--mono").trim() || "monospace";

    hatch = {
      done: hatchPattern(colors.text, 0.3, dpr),
      running: hatchPattern(colors.accent, 0.85, dpr),
    };
    grain = grainPattern(dpr);
  };

  // Diagonal hatching, 1px lines 3px apart, drawn at device resolution.
  const hatchPattern = (color, alpha, dpr) => {
    const size = 3;
    const tile = document.createElement("canvas");
    tile.width = tile.height = size * dpr;
    const t = tile.getContext("2d");
    t.scale(dpr, dpr);
    t.strokeStyle = rgba(color, alpha);
    t.lineWidth = 1;
    t.beginPath();
    for (const offset of [-size, 0, size]) {
      t.moveTo(offset, size);
      t.lineTo(offset + size, 0);
    }
    t.stroke();
    const pattern = ctx.createPattern(tile, "repeat");
    pattern.setTransform(new DOMMatrix().scale(1 / dpr));
    return pattern;
  };

  // Fine grain: a 256px tile of per-pixel noise at device resolution, light
  // and dark specks around the page colour, repeated across the hero.
  const grainPattern = (dpr) => {
    const size = 256;
    const tile = document.createElement("canvas");
    tile.width = tile.height = size;
    const t = tile.getContext("2d");
    const image = t.createImageData(size, size);
    let seed = 1;
    for (let i = 0; i < image.data.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const v = seed / 4294967296;
      const light = v > 0.5;
      const shade = light ? colors.text : [0, 0, 0];
      image.data[i] = shade[0];
      image.data[i + 1] = shade[1];
      image.data[i + 2] = shade[2];
      image.data[i + 3] = Math.abs(v - 0.5) * (light ? 44 : 70);
    }
    t.putImageData(image, 0, 0);
    const pattern = ctx.createPattern(tile, "repeat");
    pattern.setTransform(new DOMMatrix().scale(1 / dpr));
    return pattern;
  };

  let hatch = {};
  let grain = null;

  // Erase most of the chart behind the content column so the text stays
  // readable.
  const quietColumn = (strength) => {
    const ramp = 140;
    const gradient = ctx.createLinearGradient(0, 0, W, 0);
    const stop = (x, a) => gradient.addColorStop(Math.min(1, Math.max(0, x / W)), `rgba(0,0,0,${a})`);
    stop(column.l - ramp, 0);
    stop(column.l, strength);
    stop(column.r, strength);
    stop(column.r + ramp, 0);
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  };

  // One bar per package run, read from the cast: every progress frame
  // redraws each lane as "[n] @acme/name".
  const loadBars = async () => {
    const source = await fetch(player.getAttribute("src"));
    const events = (await source.text())
      .trim()
      .split("\n")
      .slice(1)
      .map((line) => JSON.parse(line))
      .filter((event) => event[1] === "o");

    // the player shortens every pause to idle-time-limit; do the same
    const limit = Number(player.getAttribute("idle-time-limit")) || Infinity;
    let raw = "";
    let previous = 0;
    let time = 0;
    const chunks = [];
    for (const [at, , data] of events) {
      time += Math.min(at - previous, limit);
      previous = at;
      raw += data;
      chunks.push({ end: raw.length, time });
    }

    // A package's line moves up the display as the ones above it finish, so
    // the line number is not its worker: track each package by name, then
    // place it in the lane that came free first, as a worker would take it.
    const lanePattern = /\[(\d+)\]\u001b\[39m \u001b\[[\d;]*m(@acme\/[\w-]+)/g;
    const runs = new Map();
    let lanes = 0;
    let chunk = 0;
    for (const match of raw.matchAll(lanePattern)) {
      const end = match.index + match[0].length;
      while (chunks[chunk].end < end) chunk++;
      const seen = chunks[chunk].time;
      lanes = Math.max(lanes, Number(match[1]));
      const run = runs.get(match[2]);
      if (run) run.end = seen;
      else runs.set(match[2], { start: seen, end: seen });
    }

    const free = new Array(lanes).fill(-Infinity);
    const bars = [...runs.values()].sort((a, b) => a.start - b.start);
    for (const bar of bars) {
      const idle = free.findIndex((until) => until <= bar.start);
      bar.lane = idle === -1 ? free.indexOf(Math.min(...free)) : idle;
      free[bar.lane] = bar.end;
    }

    return {
      bars,
      lanes,
      start: Math.min(...bars.map((bar) => bar.start)),
      end: Math.max(...bars.map((bar) => bar.end)),
    };
  };

  // seconds a finished bar takes to fade from amber to grey
  const TAIL = 1.5;
  // seconds after the build ends before the chart starts fading back to the
  // waiting design, and how long that takes; the recording holds for about
  // six seconds
  const RESET_DELAY = 1;
  const RESET_FADE = 3;

  let build = null;
  let reported = -1;
  let reportedAt = 0;

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    // the chart sits at half strength, and at about a quarter behind the text
    if (build) {
      ctx.globalAlpha = 0.5;
      drawChart();
      ctx.globalAlpha = 1;
    }
    quietColumn(0.44);

    // the grain covers the whole hero evenly, text column included
    if (grain) {
      ctx.fillStyle = grain;
      ctx.fillRect(0, 0, W, H);
    }
  };

  const drawChart = () => {

    // currentTime updates in steps; advance between steps on the clock, by at
    // most a second so a paused player does not run on
    const now = performance.now();
    const current = player.currentTime ?? 0;
    if (current !== reported) {
      reported = current;
      reportedAt = now;
    }
    const time = current + Math.min((now - reportedAt) / 1000, 1);

    const top = lines.top;
    const laneH = lines.height;
    const left = 24;
    const right = W - 24;
    const scale = (right - left) / (build.end - build.start);
    const at = (t) => left + (t - build.start) * scale;
    const head = at(time);

    ctx.font = `10px ${mono}`;
    ctx.textBaseline = "middle";
    for (let lane = 0; lane < build.lanes; lane++) {
      const y = top + lane * laneH;
      ctx.fillStyle = rgba(colors.text, 0.035);
      ctx.fillRect(left, y + laneH - 1, right - left, 1);
    }

    // After the last package finishes, while the terminal holds its last
    // frame, the whole chart fades back to the waiting design it starts the
    // loop with.
    const reset = Math.min(1, Math.max(0, (time - build.end - RESET_DELAY) / RESET_FADE));
    const layer = (alpha, paint) => {
      if (alpha <= 0) return;
      const outer = ctx.globalAlpha;
      ctx.globalAlpha = outer * alpha;
      paint();
      ctx.globalAlpha = outer;
    };

    for (const bar of build.bars) {
      const x1 = at(bar.start);
      const x2 = Math.max(x1 + 2, at(bar.end) - 2);
      const y = Math.round(top + bar.lane * laneH + laneH * 0.25);
      const h = Math.round(laneH * 0.5);

      // waiting: a faint fill inside a dotted outline
      const waiting = () => {
        ctx.fillStyle = rgba(colors.text, 0.03);
        ctx.fillRect(x1, y, x2 - x1, h);
        ctx.setLineDash([1, 2]);
        ctx.strokeStyle = rgba(colors.text, 0.22);
        ctx.strokeRect(x1 + 0.5, y + 0.5, x2 - x1 - 1, h - 1);
        ctx.setLineDash([]);
      };
      // amber hatching up to `x`, with a solid edge there
      const running = (x) => {
        ctx.fillStyle = rgba(colors.accent, 0.16);
        ctx.fillRect(x1, y, x - x1, h);
        ctx.fillStyle = hatch.running;
        ctx.fillRect(x1, y, x - x1, h);
        ctx.fillStyle = rgba(colors.accent, 0.95);
        ctx.fillRect(x - 2, y, 2, h);
      };
      // finished: grey hatching with a solid top edge
      const finished = () => {
        ctx.fillStyle = rgba(colors.text, 0.05);
        ctx.fillRect(x1, y, x2 - x1, h);
        ctx.fillStyle = hatch.done;
        ctx.fillRect(x1, y, x2 - x1, h);
        ctx.fillStyle = rgba(colors.text, 0.22);
        ctx.fillRect(x1, y, x2 - x1, 1);
      };

      if (time >= bar.end) {
        // a just-finished bar stays amber and fades to grey over TAIL
        // seconds, so the most recent work trails behind the playhead
        const amber = Math.max(0, 1 - (time - bar.end) / TAIL);
        layer(1 - reset, () => {
          finished();
          layer(amber, () => running(x2));
        });
        layer(reset, waiting);
      } else if (time >= bar.start) {
        waiting();
        running(Math.min(head, x2));
      } else {
        waiting();
      }
    }

    if (time >= build.start && time <= build.end) {
      ctx.fillStyle = rgba(colors.accent, 0.55);
      ctx.fillRect(head, top - 16, 1, build.lanes * laneH + 16);
      ctx.fillStyle = rgba(colors.accent, 0.9);
      ctx.textBaseline = "alphabetic";
      ctx.fillText(`${(time - build.start).toFixed(2)}s`, head + 5, top - 6);
    }
  };

  const FPS = 30;
  let last = 0;
  const loop = (now) => {
    // nothing to draw once the hero has scrolled away
    if (scrollY < H && now - last >= 1000 / FPS) {
      last = now;
      draw();
    }
    requestAnimationFrame(loop);
  };

  const refresh = () => {
    measure();
    draw();
  };

  let resizeTimer = 0;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(refresh, 150);
  });
  new MutationObserver(refresh).observe(root, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  measure();
  loadBars()
    .then((loaded) => {
      build = loaded;
      // the player changes the hero's height once it loads
      refresh();
      requestAnimationFrame(loop);
    })
    .catch((error) => console.error("background: cannot read the recording", error));
})();
