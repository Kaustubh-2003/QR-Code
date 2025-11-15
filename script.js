function generateQR() {
  const input = document.getElementById("url-input").value;
  const qrDiv = document.getElementById("qrcode");
  qrDiv.innerHTML = '';

  if (!input.trim()) return;

  const qr = new QRCode(qrDiv, {
    text: input,
    width: 200,
    height: 200
  });

  setTimeout(() => {
    const img = qrDiv.querySelector("img");
    const downloadBtn = document.getElementById("downloadBtn");

    if (img) {
      downloadBtn.href = img.src;
      downloadBtn.style.display = "inline-block";
      downloadBtn.textContent = "Download QR";
    }
  }, 300);
}


particlesJS.load("particles-js", "particles.json", function () {
  console.log("Particles loaded");
});

