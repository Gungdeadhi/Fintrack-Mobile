// 28000 -> "Rp 28.000", -28000 -> "-Rp 28.000"
export default function formatCurrency(value) {
  const digits = String(Math.abs(value)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${value < 0 ? '-' : ''}Rp ${digits}`;
}
