import coverPicDom from "./dom.ts";
import pictures from "./pictures.ts";

const theDom = coverPicDom();

theDom.onLoad(() => {
    const thePics = pictures();
    theDom.onLoadPic(thePics.preload);
    theDom.onClick(thePics.sequence);
    thePics.loader(theDom.picLoader);
    fetch(
        "https://album.edgeeffect.workers.dev/?album=0qThsn"
    ).then(response => response.json().then(thePics.start));
});
