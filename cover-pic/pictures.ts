type PicLoadHandler = (url: string, title: string) => void;

export default () => {
    let last: number
    let current: number;
    let loadHandler: PicLoadHandler;
    let theList: Array<[string, string]>;

    const prev = () =>
        current == 0 ? last : current - 1;

    const next = () =>
        current == last ? 0 : current + 1;

    const preloadPicture = (index: number) => {
        (new Image()).src = theList[index][0];
    };

    const preload = () => {
        preloadPicture(next());
        preloadPicture(prev());
    };

    const loader = (callBack: PicLoadHandler) => {
        loadHandler = callBack;
    }

    const showing = (index: number) => {
        loadHandler(...theList[index]);
        current = index;
    };

    const sequence = (previous: boolean) => {
        showing(previous ? prev() : next());
    };

    const start = (picturesAndCaptions: Array<[string, string]>) => {
        theList = picturesAndCaptions;
        last = theList.length - 1;
        showing(Math.floor(Math.random() * theList.length));
    };

    return {
        "sequence": sequence,
        "preload": preload,
        "loader": loader,
        "start": start,
    }
};
