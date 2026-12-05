export function vacation(available, essentials, transportAndStay, otherTravel) {
  const trip = transportAndStay + otherTravel;
  return [trip, available - essentials - trip];
}

export function liveTogether(current, partnerCurrent, shared, deposit, setup, percent) {
  const share = percent / 100;
  const before = current + partnerCurrent;
  return [before, shared * share, shared * (1 - share), before - shared, (deposit + setup) * share];
}

export function repair(repairPrice, repairMonths, replacementPrice, replacementMonths) {
  return [Math.round(repairPrice / repairMonths), Math.round(replacementPrice / replacementMonths)];
}

export function sideJob(pay, expenses, work, commute, preparation, free) {
  const hours = work + commute + preparation;
  const net = pay - expenses;
  return [net, net / hours, free - hours];
}

export function careerBreak(savings, monthly, breakMonths, searchMonths) {
  return [Math.floor(savings / monthly), savings - monthly * (breakMonths + searchMonths)];
}

export function installment(cashPrice, saved, upfront, months, payment, fees, spare) {
  const total = upfront + months * payment + fees;
  const remaining = Math.max(0, cashPrice - saved);
  const wait = remaining === 0 ? 0 : spare > 0 ? Math.ceil(remaining / spare) : null;
  return [total, total - cashPrice, payment, spare - payment, wait];
}
