import { calculateFine } from './fine-calculator';
describe('calculateFine', () => {
  const due = new Date('2026-12-01T10:00:00.000Z');
  it('returns zero for an on-time return', () => { expect(calculateFine(due, new Date('2026-12-01T10:00:00.000Z'), 50)).toBe(0); });
  it('charges for a late return', () => { expect(calculateFine(due, new Date('2026-12-03T10:00:00.000Z'), 50)).toBe(100); });
});
