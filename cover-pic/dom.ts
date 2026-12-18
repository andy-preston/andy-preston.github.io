type ClickHandler = (onLeft: boolean) => void;
type LoadHandler = () => void;

export default () => {
    const figure = document.getElementById("cover-pic");
    if (figure === null) {
        throw new Error("Can't find element id=cover-pic");
    }

    const image = figure.getElementsByTagName("img").item(0);
    if (image === null) {
        throw new Error("Can't find image element in cover-pic");
    }

    const caption = figure.getElementsByTagName("figcaption").item(0);
    if (caption === null) {
        throw new Error("Can't find caption element in cover-pic");
    }

    const onLoad = (callBack: LoadHandler) => {
        window.addEventListener("load", callBack);
    };

    const onClick = (callBack: ClickHandler) => {
        figure.addEventListener("click", (event) => {
            const onLeft = event.offsetX < image.width / 2;
            callBack(onLeft);
        });
    };

    const onLoadPic = (callBack: LoadHandler) => {
        image.addEventListener("load", () => {
            figure.removeAttribute("style");
            caption.innerHTML = image.getAttribute("alt") || '';
            callBack();
        });
    };

    const picLoader = (url: string, title: string) => {
        image.setAttribute("src", url);
        image.setAttribute("alt", title);
    };

    return {
        'onLoad': onLoad,
        'onLoadPic': onLoadPic,
        'picLoader': picLoader,
        'onClick': onClick,
    };

};
