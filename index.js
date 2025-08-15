function calculate(op) {
    let n1 = parseFloat(document.getElementById('num1').value);
    let n2 = parseFloat(document.getElementById('num2').value);
    let output = '';
    if (isNaN(n1) || isNaN(n2)) {
        output = 'Please enter both numbers';
    } else {
        switch (op) {
            case 'add': output = n1 + n2; break;
            case 'subtract': output = n1 - n2; break;
            case 'multiply': output = n1 * n2; break;
            case 'divide':
                if (n2 === 0) output = 'Error: Divide by 0';
                else output = (n1 / n2);
                break;
        }
    }
    document.getElementById('result').textContent = "Result: " + output;
}