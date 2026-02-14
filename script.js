function showBackground() {
    const para = document.getElementById("para1");
    para.innerText = "HAPPY BIRTHDAY NIRANJANA";

    const btn = document.getElementById("btn1");
    btn.hidden = true;

    document.body.classList.add('show-background');
}
