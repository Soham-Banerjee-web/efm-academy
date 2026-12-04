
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

function draw() {
    const T = Number(period.value);
    const d = Number(depth.value);
    const a = Number(amp.value);

    if (
        ![T, d, a].every(Number.isFinite) ||
        T <= 0 || d <= 0 || a < 0
    ) {
        result.textContent =
            "Enter positive period and depth and nonnegative amplitude.";
        return;
    }

    const g = 9.81;
    const omega = 2 * Math.PI / T;

    let lo = 0;
    let hi = Math.max(1, omega ** 2 / g);

    while (
        g * hi * Math.tanh(hi * d) < omega ** 2
    ) {
        hi *= 2;
    }

    for (let i = 0; i < 80; i++) {
        const mid = (lo + hi) / 2;

        if (
            g * mid * Math.tanh(mid * d) < omega ** 2
        ) {
            lo = mid;
        } else {
            hi = mid;
        }
    }

    const k = (lo + hi) / 2;
    const L = 2 * Math.PI / k;
    const c = omega / k;

    const kd = k * d;

    const correction = kd > 350
        ? 0
        : 2 * kd / Math.sinh(2 * kd);

    const cg = c / 2 * (1 + correction);

    result.textContent =
        `Wavelength: ${L.toFixed(2)} m · ` +
        `Phase speed: ${c.toFixed(2)} m/s · ` +
        `Group speed: ${cg.toFixed(2)} m/s · ` +
        `ka: ${(k * a).toFixed(3)}`;

    if (k * a > 0.1 || a / d > 0.1) {
        result.textContent +=
            " — Check linear theory validity.";
    }

    const ctx = wave.getContext("2d");
    const width = wave.width;
    const height = wave.height;

    ctx.clearRect(0, 0, width, height);

    ctx.strokeStyle = "#67e8f9";
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (let x = 0; x <= width; x++) {
        const position = x / width * 240;

        const y = height / 2 -
            height * 0.3 *
            a / Math.max(1, a) *
            Math.cos(k * position);

        if (x === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.stroke();
}

for (const element of [period, depth, amp]) {
    element.oninput = draw;
}

draw();
render();
