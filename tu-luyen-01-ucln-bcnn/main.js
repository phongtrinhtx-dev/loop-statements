// Tự luyện 1 – Ước chung lớn nhất và bội chung nhỏ nhất
const aInput = document.getElementById("a");
const bInput = document.getElementById("b");
const calculateButton = document.getElementById("btn-calculate");
const resultElement = document.getElementById("result");

calculateButton.addEventListener("click", function () {
    const a = Number(aInput.value);
    const b = Number(bInput.value);
    const isValid = Number.isInteger(a) && a > 0 && Number.isInteger(b) && b > 0;

    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập hai số nguyên dương.";
    } else {
        // Thuật toán Euclid: UCLN(x, y) = UCLN(y, x % y), dừng khi phần dư bằng 0
        let x = a;
        let y = b;
        let steps = "";

        while (y !== 0) {
            const remainder = x % y;
            steps += x + " % " + y + " = " + remainder + "\n";
            x = y;
            y = remainder;
        }

        const gcd = x;
        const lcm = (a * b) / gcd;

        resultElement.textContent =
            "Các bước Euclid:\n" + steps +
            "UCLN(" + a + ", " + b + ") = " + gcd + "\n" +
            "BCNN(" + a + ", " + b + ") = " + lcm;
    }
});
