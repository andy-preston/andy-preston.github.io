type PicLoadHandler = (url: string, title: string) => void;

export default () => {
    let lastPicture: number
    let currentPicture: number;
    let loadHandler: PicLoadHandler;
    let theList: Array<[string, string]>;

    const firstPicture = () =>
        Math.floor(Math.random() * theList.length);

    const nextPicture = (goBackwards: Boolean) => goBackwards ?
        (currentPicture == 0 ? lastPicture : currentPicture - 1) :
        (currentPicture == lastPicture ? 0 : currentPicture + 1);

    const loader = (callBack: PicLoadHandler) => {
        loadHandler = callBack;
    }

    const showPicture = (index: number) => {
        loadHandler(...theList[index]);
        currentPicture = index;
    };

    const preloadPicture = (index: number) => {
        (new Image()).src = theList[index][0];
    };

    const onLoad = () => {
        preloadPicture(nextPicture(false));
        preloadPicture(nextPicture(true));
    };

    const onClick = (onLeft: boolean) => {
        showPicture(nextPicture(onLeft));
    };

    const start = (picturesAndCaptions: Array<[string, string]>) => {
        theList = picturesAndCaptions;
        lastPicture = theList.length - 1;
        showPicture(firstPicture());
    };

    return {
        "onClick": onClick,
        "onLoad": onLoad,
        "loader": loader,
        "start": start,
    }
};
