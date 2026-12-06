// Tự luyện 3 – Tìm số hoàn hảo
const MAX_N = 10000;

const numberInput = document.getElementById("number");
const findButton = document.getElementById("btn-find");
const resultElement = document.getElementById("result");

findButton.addEventListener("click", function () {
    const n = Number(numberInput.value);
    const isValid = numberInput.value !== "" && Number.isInteger(n) && n >= 1 && n <= MAX_N;

    if (!isValid) {
        resultElement.textContent = "Vui lòng nhập số nguyên từ 1 đến " + MAX_N + ".";
    } else {
        let resultText = "";
        let perfectCount = 0;

        for (let candidate = 2; candidate <= n; candidate++) {
            let divisorSum = 0;
            let divisorText = "";

            // Ước thực sự lớn nhất của candidate không vượt quá candidate / 2
            for (let d = 1; d <= candidate / 2; d++) {
                if (candidate % d !== 0) {
                    continue;               // d không phải ước, bỏ qua
                }
                divisorSum += d;
                divisorText += (divisorText === "" ? "" : " + ") + d;
            }

            if (divisorSum === candidate) {
                resultText += candidate + " = " + divisorText + "\n";
                perfectCount++;
            }
        }

        resultElement.textContent = perfectCount === 0
            ? "Không có số hoàn hảo nào từ 1 đến " + n + "."
            : "Có " + perfectCount + " số hoàn hảo từ 1 đến " + n + ":\n" + resultText;
    }
});
