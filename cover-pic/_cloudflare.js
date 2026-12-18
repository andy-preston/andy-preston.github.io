const CACHE_SECONDS = 60 * 60 * 12;

const parseItem = (dataObject) => {
    try {
        const { url, title } = JSON.parse(decodeURIComponent(dataObject));
        return url == undefined
            ? null
            : [url, title ?? "NO TITLE :("];
    } catch {
        return null;
    }
};

const byTitle = (a, b) => {
    const aTitle = a[1].toUpperCase();
    const bTitle = b[1].toUpperCase();
    return aTitle < bTitle ? -1 : aTitle > bTitle ? 1 : 0;
};

const albumItems = (upstream) => {
    const items = [];
    return new HTMLRewriter().on(".list-item", {
        element(el) {
            const dataObject = el.getAttribute("data-object");
            if (!dataObject) {
                return;
            }
            const item = parseItem(dataObject);
            if (item) {
                items.push(item);
            }
        },
    }).transform(upstream).text().then(
        () => items.sort(byTitle)
    );
};

export default {
    fetch(request) {
        const album = new URL(request.url).searchParams.get("album");
        if (!album) {
            return Promise.resolve(
                Response.json({ message: "no album" }, { status: 404 }),
            );
        }
        return fetch(`https://ibb.co/album/${album}`).then(
            (upstream) => {
                if (!upstream.ok) {
                    return Response.json(
                        { message: `upstream returned ${upstream.status}` },
                        { status: 502 },
                    );
                }
                return albumItems(upstream).then((items) =>
                    Response.json(items, {
                        "headers": {
                            "cache-control": `max-age=${CACHE_SECONDS}`
                        },
                    }),
                );
            }
        );
    },
};
