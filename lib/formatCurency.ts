//take a value and currency and formats to USD
export const formatCurrency = (value: number, currency: string) => {
  try {
    const result = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

    return result;
  } catch (error) {
    return `${value.toFixed(2)} ${currency}`;
  }
};
