/**
 * Date formatting utilities for Indonesian locale
 */

/**
 * Format date to Indonesian format
 * @param date - Date object or string
 * @returns Formatted date string (e.g., "12 Juli 2025")
 */
export function formatDateIndonesian(date: Date | string): string {
    if (!date) return '';

    const dateObj = typeof date === 'string' ? new Date(date) : date;

    return dateObj.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

/**
 * Format date and time to Indonesian format
 * @param date - Date object or string
 * @returns Formatted date and time string (e.g., "12 Juli 2025, 15:30")
 */
export function formatDateTimeIndonesian(date: Date | string): string {
    if (!date) return '';

    const dateObj = typeof date === 'string' ? new Date(date) : date;

    return dateObj.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

/**
 * Format date to short format
 * @param date - Date object or string
 * @returns Formatted date string (e.g., "12/07/2025")
 */
export function formatDateShort(date: Date | string): string {
    if (!date) return '';

    const dateObj = typeof date === 'string' ? new Date(date) : date;

    return dateObj.toLocaleDateString('id-ID');
}

/**
 * Get relative time in Indonesian
 * @param date - Date object or string
 * @returns Relative time string (e.g., "2 jam yang lalu")
 */
export function getRelativeTime(date: Date | string): string {
    if (!date) return '';

    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffInMs = now.getTime() - dateObj.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMinutes / 60);
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInMinutes < 1) return 'Baru saja';
    if (diffInMinutes < 60) return `${diffInMinutes} menit yang lalu`;
    if (diffInHours < 24) return `${diffInHours} jam yang lalu`;
    if (diffInDays < 7) return `${diffInDays} hari yang lalu`;

    return formatDateIndonesian(dateObj);
}

export function getNamaHari(dateInput: string | Date): string {
    const date = new Date(dateInput);
    const options: Intl.DateTimeFormatOptions = { weekday: 'long' };
    return new Intl.DateTimeFormat('id-ID', options).format(date);
}

export const getHariTanggal = (dateInput: string | Date): string => {
    const date = new Date(dateInput);
    const hari = getNamaHari(date);
    const tanggal = formatDateIndonesian(date);
    return `${hari}, ${tanggal}`;
};
