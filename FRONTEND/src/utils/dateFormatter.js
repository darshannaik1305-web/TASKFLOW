/**
 * Formats a date string (e.g., "2026-07-01") into a readable format (e.g., "01 Jul 2026").
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'No due date';
  
  try {
    // Add timezone boundary safety by parsing parts
    const parts = dateString.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1; // 0-indexed months
      const day = parseInt(parts[2], 10);
      
      const date = new Date(year, month, day);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
      }
    }
    
    const fallbackDate = new Date(dateString);
    if (!isNaN(fallbackDate.getTime())) {
      return fallbackDate.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }
    
    return dateString;
  } catch (e) {
    return dateString;
  }
};
