
/*
 * EFM Academy
 * Academic content renderer
 */

const entries = Object.entries(content);

const page = document.querySelector("#page");
const lab = document.querySelector("#lab");
const nav = document.querySelector("#nav");
const toc = document.querySelector("#toc");
const search = document.querySelector("#search");

function link(label, href, cls = "") {
    const a = document.createElement("a");
    a.textContent = label;
    a.href = href;
    a.className = cls;
    return a;
}

function add(tag, text, parent = page) {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);
    return element;
}

function plainText(html = "") {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || "";
}

function renderMath() {
    if (window.MathJax?.typesetPromise) {
        window.MathJax.typesetPromise([page])
            .catch(error => console.error(error));
    }
}

function render() {
    const hash = location.hash || "#home";
    const q = search.value.trim().toLowerCase();

    const match = hash.match(
        /^#module-(\d+)(?:-topic-(\d+))?$/
    );

    const idx = match ? Number(match[1]) : -1;

    nav.replaceChildren(link("Home", "#home"));

    entries.forEach(([name, topics], i) => {
        nav.append(
            link(
                name,
                "#module-" + i,
                i === idx ? "active" : ""
            )
        );

        if (i === idx) {
            topics.forEach(([title], j) => {
                nav.append(
                    link(
                        title,
                        `#module-${i}-topic-${j}`,
                        "chapter"
                    )
                );
            });
        }
    });

    nav.append(
        link("Interactive laboratory", "#laboratory")
    );

    if (window.MathJax?.typesetClear) {
        window.MathJax.typesetClear([page]);
    }

    page.replaceChildren();
    toc.replaceChildren();

    lab.hidden = hash !== "#laboratory" || Boolean(q);
    page.hidden = !lab.hidden;

    if (!lab.hidden) {
        toc.append(
            link("Linear wave dispersion", "#laboratory")
        );

        draw();
        return;
    }

    /*
     * Search all academic content.
     */

    if (q) {
        add("h1", "Search results");

        let count = 0;

        entries.forEach(([name, topics], i) => {
            topics.forEach(([title, body], j) => {
                const searchable = (
                    name + " " +
                    title + " " +
                    plainText(body)
                ).toLowerCase();

                if (searchable.includes(q)) {
                    const p = add("p", "");

                    p.append(
                        link(
                            name + " / " + title,
                            `#module-${i}-topic-${j}`
                        )
                    );

                    count++;
                }
            });
        });

        if (!count) {
            add("p", "No matching topics.");
        }

        return;
    }

    /*
     * Homepage.
     */

    if (idx < 0 || !entries[idx]) {
        add("h1", "Engineering Fluid Mechanics");

        add(
            "p",
            "Understand the physics. Master the mathematics."
        ).className = "intro";

        add(
            "p",
            "A structured learning resource for engineering fluid mechanics, mathematical modelling and computational fluid dynamics."
        );

        add("h2", "Study modules");

        entries.forEach(([name, topics], i) => {
            const completed = topics.filter(
                lesson => Boolean(lesson[1])
            ).length;

            const p = add("p", "");

            p.append(
                link(name, "#module-" + i),
                document.createTextNode(
                    ` · ${completed}/${topics.length} lessons available`
                )
            );
        });

        add("h2", "Interactive laboratory");

        page.append(
            link(
                "Linear wave dispersion calculator",
                "#laboratory"
            )
        );

        return;
    }

    /*
     * Module overview.
     */

    const [name, topics] = entries[idx];

    add("h1", name);

    topics.forEach(([title], j) => {
        toc.append(
            link(title, `#module-${idx}-topic-${j}`)
        );
    });

    if (match[2] === undefined) {
        add("h2", "Chapter index");

        topics.forEach(([title, body], j) => {
            const p = add("p", "");

            p.append(
                link(
                    `${j + 1}. ${title}`,
                    `#module-${idx}-topic-${j}`
                ),
                document.createTextNode(
                    body ? "" : " — Pending"
                )
            );
        });

        return;
    }

    /*
     * Individual academic lesson.
     */

    const chapterIndex = Number(match[2]);
    const chapter = topics[chapterIndex];

    if (!chapter) {
        add("p", "Chapter not found.");
        return;
    }

    const [title, body] = chapter;

    add("h2", `${chapterIndex + 1}. ${title}`);

    const article = document.createElement("article");
    article.className = "lesson-content";

    /*
     * Lesson HTML is authored locally.
     * Do not insert untrusted external HTML here.
     */

    if (body) {
        article.innerHTML = body;
    } else {
        article.textContent =
            "This chapter is currently awaiting academic content.";
    }

    page.append(article);

    const navigation = document.createElement("div");
    navigation.className = "lesson-navigation";

    if (chapterIndex > 0) {
        navigation.append(
            link(
                "← Previous chapter",
                `#module-${idx}-topic-${chapterIndex - 1}`
            )
        );
    }

    navigation.append(
        link("Module index", `#module-${idx}`)
    );

    if (chapterIndex < topics.length - 1) {
        navigation.append(
            link(
                "Next chapter →",
                `#module-${idx}-topic-${chapterIndex + 1}`
            )
        );
    }

    page.append(navigation);

    renderMath();

    window.scrollTo(0, 0);
}

/*
 * Navigation and theme.
 */

search.oninput = render;

window.addEventListener("hashchange", () => {
    search.value = "";
    render();

    document.querySelector("#sidebar")
        .classList.remove("open");
});

document.querySelector("#menu").onclick = () => {
    document.querySelector("#sidebar")
        .classList.toggle("open");
};

document.querySelector("#theme").onclick = () => {
    document.body.classList.toggle("dark");

    localStorage.setItem(
        "efm-theme",
        document.body.classList.contains("dark")
            ? "dark"
            : "light"
    );
};

if (localStorage.getItem("efm-theme") === "dark") {
    document.body.classList.add("dark");
}

/*
 * Interactive linear wave laboratory.
 */


const period = document.querySelector("#period");
const depth = document.querySelector("#depth");
const amp = document.querySelector("#amp");
const result = document.querySelector("#result");
const wave = document.querySelector("#wave");

let simulationTime = 0;
let playing = false;
let previousFrame = null;
let animationFrame = null;
let playbackSpeed = 1;
let waveState = null;


// ==================================================
// ANIMATION CONTROLS
// ==================================================

const controls = document.createElement("div");

controls.style.cssText = `
    display:flex;
    flex-wrap:wrap;
    align-items:center;
    gap:12px;
    margin:16px 0;
`;

controls.innerHTML = `
    <button type="button" id="wavePlay">Play</button>
    <button type="button" id="waveReset">Reset</button>

    <label for="waveSpeed">Playback speed</label>

    <select id="waveSpeed">
        <option value="0.25">0.25x</option>
        <option value="0.5">0.5x</option>
        <option value="1" selected>1x</option>
        <option value="2">2x</option>
        <option value="4">4x</option>
    </select>

    <span id="waveTime">Time: 0.00 s</span>
`;

wave.parentElement.insertBefore(controls, wave);

const playButton = controls.querySelector("#wavePlay");
const resetButton = controls.querySelector("#waveReset");
const speedSelect = controls.querySelector("#waveSpeed");
const timeLabel = controls.querySelector("#waveTime");


// ==================================================
// DISPERSION SOLVER
// ==================================================

function solveWave(T, d, a) {

    const g = 9.81;
    const omega = 2 * Math.PI / T;
    const target = omega ** 2;

    if (!Number.isFinite(target) || target <= 0) {
        throw new Error("Period outside numerical range.");
    }

    let lo = 0;
    let hi = Math.max(
        target / g,
        omega / Math.sqrt(g * d)
    );

    if (!Number.isFinite(hi) || hi <= 0) {
        throw new Error("Invalid initial wave bracket.");
    }

    const residual = k =>
        g * k * Math.tanh(k * d) - target;

    let bracketed = false;

    for (let i = 0; i < 100; i++) {

        const value = residual(hi);

        if (!Number.isFinite(value)) {
            throw new Error("Dispersion solver overflow.");
        }

        if (value >= 0) {
            bracketed = true;
            break;
        }

        hi *= 2;
    }

    if (!bracketed) {
        throw new Error("Unable to bracket wave number.");
    }

    for (let i = 0; i < 100; i++) {

        const mid = lo + (hi - lo) / 2;

        if (residual(mid) < 0) {
            lo = mid;
        } else {
            hi = mid;
        }
    }

    const k = lo + (hi - lo) / 2;

    if (
        k <= 0 ||
        !Number.isFinite(k) ||
        Math.abs(residual(k)) / target > 1e-8
    ) {
        throw new Error("Dispersion solver did not converge.");
    }

    const L = 2 * Math.PI / k;
    const c = omega / k;
    const kd = k * d;

    const correction =
        kd > 350 ? 0 :
        kd < 1e-6 ? 1 :
        2 * kd / Math.sinh(2 * kd);

    const cg = c / 2 * (1 + correction);

    if (![L, c, cg].every(Number.isFinite)) {
        throw new Error("Non-finite wave parameters.");
    }

    return { T, d, a, omega, k, L, c, cg };
}


// ==================================================
// PHYSICAL CANVAS
// ==================================================

function drawWave() {

    if (!waveState) return;

    const { a, k, omega } = waveState;

    const ctx = wave.getContext("2d");

    const width = wave.width;
    const height = wave.height;

    const left = 75;
    const right = width - 20;
    const top = 20;
    const bottom = height - 45;

    const plotWidth = right - left;
    const plotHeight = bottom - top;

    const domain = 240;

    // Adaptive physical vertical scale.
    // Tick labels always report metres.

    const verticalLimit = Math.max(1, 1.25 * a);

    const X = x =>
        left + x / domain * plotWidth;

    const Y = z =>
        top + (verticalLimit - z) /
        (2 * verticalLimit) * plotHeight;

    const foreground =
        getComputedStyle(wave).color;

    ctx.clearRect(0, 0, width, height);

    ctx.font = "12px sans-serif";
    ctx.fillStyle = foreground;
    ctx.strokeStyle = foreground;
    ctx.lineWidth = 1;

    // Horizontal grid and elevation labels

    for (let i = 0; i <= 4; i++) {

        const z =
            -verticalLimit +
            i * verticalLimit / 2;

        const y = Y(z);

        ctx.globalAlpha = 0.15;

        ctx.beginPath();
        ctx.moveTo(left, y);
        ctx.lineTo(right, y);
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.textAlign = "right";

        ctx.fillText(
            z.toPrecision(3),
            left - 8,
            y + 4
        );
    }

    // Horizontal distance labels

    for (let x = 0; x <= domain; x += 40) {

        ctx.globalAlpha = 0.12;

        ctx.beginPath();
        ctx.moveTo(X(x), top);
        ctx.lineTo(X(x), bottom);
        ctx.stroke();

        ctx.globalAlpha = 1;
        ctx.textAlign = "center";

        ctx.fillText(
            String(x),
            X(x),
            bottom + 18
        );
    }

    // Still-water level

    ctx.setLineDash([5, 5]);

    ctx.beginPath();
    ctx.moveTo(left, Y(0));
    ctx.lineTo(right, Y(0));
    ctx.stroke();

    ctx.setLineDash([]);

    // Axis titles

    ctx.textAlign = "center";

    ctx.fillText(
        "Horizontal distance x (m)",
        left + plotWidth / 2,
        height - 8
    );

    ctx.save();
    ctx.translate(15, top + plotHeight / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText("Elevation (m)", 0, 0);
    ctx.restore();

    // Airy wave surface:
    // eta = a cos(kx - omega*t)

    ctx.beginPath();

    const phaseTime =
        simulationTime % waveState.T;

    for (let i = 0; i <= plotWidth; i++) {

        const x = i / plotWidth * domain;

        const eta = a * Math.cos(
            k * x - omega * phaseTime
        );

        if (i === 0) {
            ctx.moveTo(X(x), Y(eta));
        } else {
            ctx.lineTo(X(x), Y(eta));
        }
    }

    ctx.strokeStyle = "#0891b2";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    timeLabel.textContent =
        `Time: ${simulationTime.toFixed(2)} s`;
}


// ==================================================
// INPUT VALIDATION
// ==================================================

function draw() {

    const fields = [period, depth, amp];

    const T = Number(period.value);
    const d = Number(depth.value);
    const a = Number(amp.value);

    waveState = null;

    if (
        fields.some(field => field.value.trim() === "") ||
        ![T, d, a].every(Number.isFinite) ||
        T <= 0 || d <= 0 || a < 0
    ) {
        pauseWave();

        wave.getContext("2d").clearRect(
            0, 0, wave.width, wave.height
        );

        result.textContent =
            "Enter positive period and depth " +
            "and nonnegative amplitude.";

        return;
    }

    try {

        waveState = solveWave(T, d, a);

        const { L, c, cg, k } = waveState;

        result.textContent =
            `Wavelength: ${L.toFixed(2)} m | ` +
            `Phase speed: ${c.toFixed(2)} m/s | ` +
            `Group speed: ${cg.toFixed(2)} m/s | ` +
            `ka: ${(k*a).toFixed(3)}`;

        if (k*a > 0.1 || a/d > 0.1) {
            result.textContent +=
                " - Check linear theory validity.";
        }

        if (L < 4 * 240 / (wave.width - 95)) {
            result.textContent +=
                " - Wavelength too short for reliable plotting.";
        }

        drawWave();

    } catch (error) {

        pauseWave();

        wave.getContext("2d").clearRect(
            0, 0, wave.width, wave.height
        );

        result.textContent = error.message;
    }
}


// ==================================================
// ANIMATION ENGINE
// ==================================================

function animate(timestamp) {

    if (!playing) return;

    if (previousFrame !== null) {

        const dt = Math.min(
            (timestamp - previousFrame) / 1000,
            0.1
        );

        simulationTime += dt * playbackSpeed;
    }

    previousFrame = timestamp;

    drawWave();

    animationFrame =
        requestAnimationFrame(animate);
}

function pauseWave() {

    playing = false;
    previousFrame = null;

    if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }

    playButton.textContent = "Play";
}

playButton.addEventListener("click", () => {

    if (!waveState) return;

    if (playing) {
        pauseWave();
    } else {

        playing = true;
        previousFrame = null;

        playButton.textContent = "Pause";

        animationFrame =
            requestAnimationFrame(animate);
    }
});

resetButton.addEventListener("click", () => {

    pauseWave();
    simulationTime = 0;
    drawWave();
});

speedSelect.addEventListener("change", () => {

    playbackSpeed = Number(speedSelect.value);
});

document.addEventListener("visibilitychange", () => {

    if (document.hidden) pauseWave();
});

for (const element of [period, depth, amp]) {

    element.oninput = draw;
}

draw();
render();
