const input = document.getElementById('numberInput');
const button = document.getElementById('doubleBtn');

button.addEventListener('click', function () {
  const value = Number(input.value);

  console.log(value * 2); // 1.3

  const name = prompt('Введите ваше имя:'); // 1.4
  alert('Привет, ' + name + '!');
});