export function move(current, proposed, upfront) {
  const monthly = proposed - current;
  const months = upfront === 0 ? 0 : monthly > 0 ? Math.ceil(upfront / monthly) : null;
  return { monthly, firstYear: monthly * 12 - upfront, months };
}

export function course(price, hours, hourlyValue, months) {
  const total = price + hours * hourlyValue;
  return { total, monthly: Math.ceil(total / months) };
}
