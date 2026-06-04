// Date Time Utilities

export const transformToDateUTC = (localDate: Date): Date => new Date(Date.UTC(
  localDate.getFullYear(),
  localDate.getMonth(),
  localDate.getDate(),
  0, 0, 0, 0
));
