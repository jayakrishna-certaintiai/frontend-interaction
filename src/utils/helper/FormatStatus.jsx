export function FormatStatus(status) {
    if (!status) return '';

    return status
        .toLowerCase()
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}
