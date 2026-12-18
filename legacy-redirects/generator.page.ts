// cSpell:words ebtables

const redirector = (basename: string, legacy: string, redirectTo: string) => {
    return {
        "url": legacy,
        "redirectTo": redirectTo,
        "title": basename,
        "layout": "./_redirect.vto"
    };
};

const legacyPages = [
    "accessing-doctrine-models-as-arrays",
    "agility",
    "arbitrary-js",
    "blue-pill-black-magic-probe",
    "coding-katas-vs-real-life",
    "docker-gui-non-root",
    "exceptions-for-php-errors",
    "if-parentheses",
    "little-javascript-examples",
    "null-transport",
    "optimal-dd",
    "orm-sceptic",
    "tab-indent"
];

export default function* (_: Lume.Data) {
    for (const page of legacyPages) {
        yield redirector(page, `/${page}.html`, `/${page}/`);
    }
    // This one is spelled incorrectly as well as being "old style"
    yield redirector(
        "ffmpeg-recipes",
        "/ffmpeg-recipies.html",
        "/ffmpeg-recipes/"
    );
    // These were discarded
    // because I was talking out of my... erm... hat
    yield redirector("ebtables", "/ebtables.html", "/");
    yield redirector("bitcoin", "/bitcoin/", "/");
}
