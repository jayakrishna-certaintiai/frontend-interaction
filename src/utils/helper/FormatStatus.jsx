// The following function is used to capitalize and format the words of the provided status after evry ' ' abd '-'.
export function FormatStatus(status) {
    if (!status) return '';

    return status
        .toLowerCase()
        .split(/[\s-]/) // Split by both spaces and hyphens
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ') // Temporarily join with spaces
        .replace(/ (\w)/g, '-$1'); // Replace spaces before capitalized words with '-'
}
