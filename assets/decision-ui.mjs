import { move, course } from './decision-calcs.mjs';

const form = document.querySelector('.decision-form');
const result = document.querySelector('.decision-result');
const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const values = Array.from(form.querySelectorAll('input'), input => input.valueAsNumber);
  let rows;

  if (form.dataset.calculator === 'move') {
    const { monthly, firstYear, months } = move(...values);
    rows = [
      ['Разница в месяц', rubles.format(monthly)],
      ['Разница за первый год с учётом переезда', rubles.format(firstYear)],
      ['Срок окупаемости', months === null ? 'При таком бюджете расходы на переезд не окупаются' :
        months === 0 ? 'Разовых расходов нет' : `${months} мес.`],
    ];
  } else {
    const { total, monthly } = course(...values);
    rows = [
      ['Стоимость обучения с учётом времени', rubles.format(total)],
      ['Нужная прибавка к чистому доходу в месяц', rubles.format(monthly)],
    ];
  }

  const list = result.querySelector('dl');
  list.replaceChildren(...rows.flatMap(([label, value]) => {
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    return [term, description];
  }));
  result.hidden = false;
  result.focus();
});

form.addEventListener('input', () => { result.hidden = true; });
