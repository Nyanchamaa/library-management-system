/** Returns a fine for whole days overdue; on-time/early returns cost zero. */
export function calculateFine(dueDate: Date, returnDate: Date, ratePerDay: number): number {
  if (!Number.isFinite(ratePerDay) || ratePerDay < 0) throw new RangeError('ratePerDay must be a non-negative number');
  const overdueMs = returnDate.getTime() - dueDate.getTime();
  if (overdueMs <= 0) return 0;
  const daysLate = Math.ceil(overdueMs / (24 * 60 * 60 * 1000));
  return Number((daysLate * ratePerDay).toFixed(2));
}
