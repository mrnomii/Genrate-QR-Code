let qrContainer = document.getElementById("qrContainer");
let qrText = document.getElementById("qrText");
let genBtn = document.getElementById("genBtn");
let downloadBtn = document.getElementById("downloadBtn");
let qrImage;

const generateQR = (qrTextValue) => {
    qrContainer.innerHTML = "";

    return new QRCode(qrContainer, {
        text: qrTextValue,
        width: 200,
        height: 200,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
    });
};

const downloadQR = () => {
    qrImage = document.querySelector('#qrContainer img');

    let imgSrc = qrImage.getAttribute('src');
    console.log(imgSrc);

    downloadBtn.setAttribute('href', imgSrc);
    downloadBtn.setAttribute('download', 'QRCode.png');
};

genBtn.addEventListener("click", () => {
    let text = qrText.value;

    if (text.length > 0) {
        generateQR(text);

        qrContainer.classList.add('img-show');
        downloadBtn.classList.add('download-active');
    }
});

downloadBtn.addEventListener("click", downloadQR);