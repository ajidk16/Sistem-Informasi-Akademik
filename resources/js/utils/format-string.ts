/**
 * String formatting utilities
 */

/**
 * Capitalize first letter of each word
 * @param text - Input string
 * @returns Capitalized string
 */
export function titleCase(text: string): string {
    if (!text) return '';
    
    return text
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/**
 * Truncate text with ellipsis
 * @param text - Input string
 * @param maxLength - Maximum length before truncation
 * @returns Truncated string
 */
export function truncate(text: string, maxLength: number): string {
    if (!text) return '';
    
    if (text.length <= maxLength) return text;
    
    return text.slice(0, maxLength) + '...';
}

/**
 * Generate initials from name
 * @param name - Full name
 * @returns Initials (e.g., "John Doe" -> "JD")
 */
export function getInitials(name: string): string {
    if (!name) return '';
    
    return name
        .split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .join('')
        .slice(0, 2);
}

/**
 * Format phone number to Indonesian format
 * @param phone - Phone number string
 * @returns Formatted phone number
 */
export function formatPhoneNumber(phone: string): string {
    if (!phone) return '';
    
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // Format as Indonesian phone number
    if (cleaned.startsWith('62')) {
        // International format
        return '+62 ' + cleaned.slice(2).replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    } else if (cleaned.startsWith('0')) {
        // Local format
        return cleaned.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3');
    }
    
    return phone;
}

/**
 * Generate slug from text
 * @param text - Input text
 * @returns URL-friendly slug
 */
export function generateSlug(text: string): string {
    if (!text) return '';
    
    return text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '') // Remove special characters
        .replace(/\s+/g, '-') // Replace spaces with hyphens
        .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
        .trim();
}
