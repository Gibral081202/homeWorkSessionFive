function kalkulator(angka1, angka2, operator) {
    switch(operator) {
        case '+':
            return angka1 + angka2;
        case '-':
            return angka1 - angka2;
        case '*':
            return angka1 * angka2;
        case '/':
            return angka1 / angka2;
        default:
            return 'Operator tidak valid';
    }
    return hasil;
}

module.exports = {
    kalkulator
};