const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent.trim();

    if (value === '=') {
      display.value = eval(display.value); // ✨ evaluates the expression
    } else if (value === 'C') {
      display.value = '';
    } else {
      display.value += value;
    }
  });
});
