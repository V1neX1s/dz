let repeat;

do {
    const num1 = Number(prompt("Введіть перше число:"));
    const operator = prompt("Виберіть дію (+, -, *, /):");
    const num2 = Number(prompt("Введіть друге число:"));
    let result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        if (num2 === 0) {
            result = "Помилка: ділення на нуль";
        } else {
            result = num1 / num2;
        }
    } else {
        result = "Невідома операція";
    }

    alert(`Результат: ${result}`);
    repeat = confirm("Бажаєте продовжити роботу?");
} while (repeat);
