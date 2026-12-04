import coverPicDom from "./dom.ts";
import pictures from "./pictures.ts"

const theDom = coverPicDom();

theDom.onLoad(() => {
    const thePics = pictures();
    theDom.onLoadPic(thePics.onLoad);
    theDom.onClick(thePics.onClick);
    thePics.loader(theDom.loadPic);
    fetch(
        "https://edgeeffect-websitefrontpagealbum.web.val.run?album=0qThsn"
    ).then(response => response.json().then(thePics.start));
});
