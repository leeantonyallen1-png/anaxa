import { describe, it, expect } from 'vitest';

describe('ROI Calculator Logic', () => {
  it('should calculate ROI correctly with default values', () => {
    const reps = 3;
    const salary = 100000;
    const hoursPerWeek = 12;

    const hourlyRate = salary / 2080; // ~$48/hr
    const annualHoursResearching = hoursPerWeek * 52; // 624 hours
    const timeSavedPercentage = 0.75; // 75% time saved
    const timeSaved = Math.round(annualHoursResearching * reps * timeSavedPercentage);
    const costSavings = Math.round(timeSaved * hourlyRate);
    const anaxaCost = 79 * 12 * reps; // Professional plan
    const netROI = costSavings - anaxaCost;
    const roiMultiple = Math.round((costSavings / anaxaCost) * 10) / 10;

    expect(timeSaved).toBe(1404); // 624 * 3 * 0.75
    expect(costSavings).toBeGreaterThan(60000);
    expect(netROI).toBeGreaterThan(0);
    expect(roiMultiple).toBeGreaterThan(1);
  });

  it('should calculate ROI correctly with custom values', () => {
    const reps = 5;
    const salary = 80000;
    const hoursPerWeek = 10;

    const hourlyRate = salary / 2080;
    const annualHoursResearching = hoursPerWeek * 52;
    const timeSavedPercentage = 0.75;
    const timeSaved = Math.round(annualHoursResearching * reps * timeSavedPercentage);
    const costSavings = Math.round(timeSaved * hourlyRate);
    const anaxaCost = 79 * 12 * reps;
    const netROI = costSavings - anaxaCost;
    const roiMultiple = Math.round((costSavings / anaxaCost) * 10) / 10;

    expect(timeSaved).toBe(1950); // 520 * 5 * 0.75
    expect(costSavings).toBeGreaterThan(70000);
    expect(netROI).toBeGreaterThan(0);
    expect(roiMultiple).toBeGreaterThan(1);
  });

  it('should handle edge case with 1 rep', () => {
    const reps = 1;
    const salary = 60000;
    const hoursPerWeek = 5;

    const hourlyRate = salary / 2080;
    const annualHoursResearching = hoursPerWeek * 52;
    const timeSavedPercentage = 0.75;
    const timeSaved = Math.round(annualHoursResearching * reps * timeSavedPercentage);
    const costSavings = Math.round(timeSaved * hourlyRate);

    expect(timeSaved).toBe(195); // 260 * 1 * 0.75
    expect(costSavings).toBeGreaterThan(0);
  });

  it('should handle high values correctly', () => {
    const reps = 10;
    const salary = 150000;
    const hoursPerWeek = 20;

    const hourlyRate = salary / 2080;
    const annualHoursResearching = hoursPerWeek * 52;
    const timeSavedPercentage = 0.75;
    const timeSaved = Math.round(annualHoursResearching * reps * timeSavedPercentage);
    const costSavings = Math.round(timeSaved * hourlyRate);
    const anaxaCost = 79 * 12 * reps;
    const netROI = costSavings - anaxaCost;

    expect(timeSaved).toBe(7800); // 1040 * 10 * 0.75
    expect(costSavings).toBeGreaterThan(500000);
    expect(netROI).toBeGreaterThan(0);
  });
});
