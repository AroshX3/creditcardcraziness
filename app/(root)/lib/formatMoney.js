export const formatMoney = (num) => {
  const abs = Math.abs(num);

  const formatWithSuffix = (value, suffix) => {
    const rounded = Math.round(value * 10) / 10;
    return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}${suffix}`;
  };

  if (abs >= 1_000_000) return formatWithSuffix(num / 1_000_000, "M");
  if (abs >= 1_000) return formatWithSuffix(num / 1_000, "K");
  return String(num);
};
