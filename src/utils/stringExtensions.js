export const truncateString = (source, maxLength, postfix = '...') => {
  if (!source) {
    return '';
  }

  return source.length > maxLength ? `${source.substring(0, maxLength)}${postfix}` : source;
};
