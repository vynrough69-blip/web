document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("btn");
    const text = document.getElementById("text");

    if (!btn || !text) return;

    let state = 0;

    btn.addEventListener("click", function () {
        if (state === 0) {
            text.innerText = "sudah diklik";
            state = 1;
        } else if (state === 1) {
            text.innerText = "SUDAH DIKLIK!!";
            state = 2;
        } else {
            text.innerText = "DIBILNG UDAH DIKLIK, MALAH NGEYEL!!!!!!!!!!!!!";
        }
    });
});