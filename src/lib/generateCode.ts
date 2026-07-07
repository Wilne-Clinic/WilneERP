export const generateCode = (size: number): string => {
  if (size <= 0) return "";

  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * 10).toString()
  ).join("");
};
