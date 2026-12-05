import * as calculators from './extra-decision-calcs.mjs';

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});
const numbers = new Intl.NumberFormat('ru-RU');
const definitions = {
  'vacation': [calculators.vacation, [["Бюджет поездки","rubles"],["Остаток до следующей зарплаты","rubles"]]],
  'living-together': [calculators.liveTogether, [["Общие расходы сейчас в месяц","rubles"],["Ваш вклад в месяц","rubles"],["Вклад партнёра в месяц","rubles"],["Экономия в месяц","rubles"],["Ваш вклад при съезде","rubles"]]],
  'repair-or-replace': [calculators.repair, [["Ремонт в пересчёте на месяц","rubles"],["Замена в пересчёте на месяц","rubles"]]],
  'side-job': [calculators.sideJob, [["Чистый доход за неделю","rubles"],["Чистый доход за час","rubles"],["Свободное время после подработки, ч/нед.","number"]]],
  'career-break': [calculators.careerBreak, [["На сколько месяцев хватит накоплений","number"],["Остаток после перерыва и поиска работы","rubles"]]],
  'installment-or-save': [calculators.installment, [["Полная стоимость рассрочки","rubles"],["Разница с оплатой сразу","rubles"],["Платёж в месяц","rubles"],["Остаток в месяц после платежа","rubles"],["Месяцев до покупки за свои деньги","number"]]],
};

const form = document.querySelector('.decision-form');
const result = document.querySelector('.decision-result');
const list = result.querySelector('dl');
const [calculate, rows] = definitions[form.dataset.calculator];

form.addEventListener('submit', event => {
  event.preventDefault();
  const inputs = Array.from(form.querySelectorAll('input'), input => input.valueAsNumber);
  const values = calculate(...inputs);

  list.replaceChildren(...rows.flatMap(([label, format], index) => {
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    const value = values[index];
    description.textContent = value === null ? 'При таком остатке копить не получится' :
      (format === 'rubles' ? rubles : numbers).format(value);
    return [term, description];
  }));

  result.hidden = false;
  result.focus();
});

form.addEventListener('input', () => { result.hidden = true; });
