/**
 * Calculate estimated reading time from HTML content
 * @param {string} htmlContent - The HTML content to calculate reading time for
 * @param {number} wordsPerMinute - Average reading speed (default: 200)
 * @returns {number} - Estimated reading time in minutes
 */
export function calculateReadingTime(htmlContent, wordsPerMinute = 200) {
  if (!htmlContent) return 0;
  
  // Strip HTML tags to get plain text
  const plainText = htmlContent.replace(/<[^>]*>/g, '');
  
  // Count words (split by whitespace and filter empty strings)
  const words = plainText.trim().split(/\s+/).filter(word => word.length > 0);
  const wordCount = words.length;
  
  // Calculate reading time in minutes
  const readingTime = Math.ceil(wordCount / wordsPerMinute);
  
  // Return at least 1 minute
  return Math.max(1, readingTime);
}

/**
 * Format reading time for display
 * @param {number} minutes - Reading time in minutes
 * @returns {string} - Formatted string like "5 min read"
 */
export function formatReadingTime(minutes) {
  return `${minutes} min read`;
}
