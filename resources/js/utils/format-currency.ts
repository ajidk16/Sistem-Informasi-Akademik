/**
 * Format number to Indonesian Rupiah format
 * @param value - The value to format (string or number)
 * @returns Formatted string in Indonesian locale format
 */
export function formatRupiah(value: string | number): string {
    if (value === null || value === undefined || value === '') return '';
    const num = typeof value === 'string' ? parseInt(value.replace(/\D/g, '')) : value;
    if (isNaN(num)) return '';
    return num.toLocaleString('id-ID');
}

/**
 * Format number to currency with prefix "Rp "
 * @param value - The value to format (string or number)
 * @returns Formatted string with "Rp " prefix
 */
export function formatRupiahWithPrefix(value: string | number): string {
    const formatted = formatRupiah(value);
    return formatted ? `Rp. ${formatted}` : '';
}

/**
 * Parse formatted rupiah string back to number
 * @param value - The formatted rupiah string
 * @returns Number value
 */
export function parseRupiah(value: string): number {
    if (!value) return 0;
    const num = parseInt(value.replace(/\D/g, ''));
    return isNaN(num) ? 0 : num;
}

/**
 * Format input value for currency input fields
 * Removes non-digit characters and formats as rupiah
 * @param value - The input value
 * @returns Cleaned and formatted value
 */
export function formatCurrencyInput(value: string): string {
    if (value === undefined || value === null) return '';
    const strValue = value.toString();
    const num = strValue.replace(/\D/g, '');
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatNumberInput(value: string): string {
  const result = value.replace(/\D/g, '').replace(/^0+/, '');
  return result === '' ? '' : result;
}
