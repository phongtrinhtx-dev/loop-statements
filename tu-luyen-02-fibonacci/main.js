// Tự luyện 2 – Dãy Fibonacci
const MAX_TERMS = 50;

const countInput = document.getElementById("count");
const generateButton = document.getElementById("btn-generate");
const resultElement = document.getElementById("result");

generateButton.addEventListener("click", function () {
    const n = Number(countInput.value);
    const isValid = countInput.value !== "" && Number.isInteger(n) && n >= 1 && n <= MAX_TERMS;

    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số nguyên từ 1 đến " + MAX_TERMS + ".";
    } else {
        let previous = 0;    // F(i)
        let current = 1;     // F(i + 1)
        let sequence = "";
        let sum = 0;
        let evenCount = 0;

        for (let i = 1; i <= n; i++) {
            sequence += previous + " ";
            sum += previous;
            if (previous % 2 === 0) {
                evenCount++;
            }

            const next = previous + current;
            previous = current;
            current = next;
        }

        resultElement.textContent =
            n + " số Fibonacci đầu tiên:\n" + sequence + "\n" +
            "Tổng: " + sum + "\n" +
            "Số lượng số chẵn: " + evenCount;
    }
});
