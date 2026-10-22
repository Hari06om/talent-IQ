import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { calculateStreaks } from "../src/modules/dashboard/dashboard.service.js";

describe("Dashboard Service: Streak Calculations", () => {
  it("should return 0 current and 0 best streak for empty dates", () => {
    const result = calculateStreaks([]);
    assert.deepEqual(result, { currentStreak: 0, bestStreak: 0 });
  });

  it("should return 0 current and 0 best streak for null/undefined dates", () => {
    const result = calculateStreaks(null);
    assert.deepEqual(result, { currentStreak: 0, bestStreak: 0 });
  });

  it("should calculate current streak when submitted today and yesterday", () => {
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];
    const yesterdayStr = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    const twoDaysAgoStr = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

    const dates = [todayStr, yesterdayStr, twoDaysAgoStr];
    const result = calculateStreaks(dates);

    assert.equal(result.currentStreak, 3);
    assert.equal(result.bestStreak, 3);
  });

  it("should calculate current streak when submitted yesterday but not yet today", () => {
    const now = new Date();
    const yesterdayStr = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    const twoDaysAgoStr = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

    const dates = [yesterdayStr, twoDaysAgoStr];
    const result = calculateStreaks(dates);

    assert.equal(result.currentStreak, 2);
    assert.equal(result.bestStreak, 2);
  });

  it("should return 0 current streak if last submission was 3 days ago", () => {
    const now = new Date();
    const threeDaysAgoStr = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
    const fourDaysAgoStr = new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];

    const dates = [threeDaysAgoStr, fourDaysAgoStr];
    const result = calculateStreaks(dates);

    assert.equal(result.currentStreak, 0);
    assert.equal(result.bestStreak, 2);
  });

  it("should correctly identify best streak when past streak exceeds current streak", () => {
    const now = new Date();
    const todayStr = now.toISOString().split("T")[0];

    // Historical 5-day streak in 2025
    const pastDates = [
      "2025-01-01",
      "2025-01-02",
      "2025-01-03",
      "2025-01-04",
      "2025-01-05",
      todayStr,
    ];

    const result = calculateStreaks(pastDates);

    assert.equal(result.currentStreak, 1);
    assert.equal(result.bestStreak, 5);
  });
});
