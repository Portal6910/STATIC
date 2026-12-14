import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computePowerState,
  calculateBatteryHealthCurve,
  calculateBundlePricing,
  evaluateErgonomics,
} from './powerLogic';

test('Smart Bypass isolates battery at 100% when mouse is on pad', () => {
  const result = computePowerState(100, true, 8000, 'wireless-8k');
  assert.equal(result.mode, 'BYPASS_DIRECT');
  assert.equal(result.batteryIsolated, true);
  assert.equal(result.batteryChargeWatts, 0);
  assert.ok(result.systemDirectWatts > 0);
  assert.equal(result.coilWatts, result.systemDirectWatts);
});

test('Simultaneous charge + active mode runs below 100% on pad', () => {
  const result = computePowerState(64, true, 8000, 'wireless-8k');
  assert.equal(result.mode, 'CHARGING_AND_ACTIVE');
  assert.equal(result.batteryIsolated, false);
  assert.ok(result.batteryChargeWatts > 1.0);
  assert.ok(result.coilWatts > result.systemDirectWatts);
});

test('Portable mode computes multi-week endurance in Bluetooth mode', () => {
  const result = computePowerState(100, false, 8000, 'bluetooth');
  assert.equal(result.mode, 'PORTABLE_BATTERY');
  assert.equal(result.coilWatts, 0);
  assert.ok(result.estimatedOffPadHours >= 300); // > 25 days at 12h/day
  assert.match(result.estimatedOffPadDaysText, /Hafta/);
});

test('Smart Bypass preserves dramatically higher 1000-day battery health than trickle charging', () => {
  const bypassHealth = calculateBatteryHealthCurve(1000, true);
  const trickleHealth = calculateBatteryHealthCurve(1000, false);
  assert.ok(bypassHealth >= 95);
  assert.ok(trickleHealth <= 72);
  assert.ok(bypassHealth - trickleHealth > 20);
});

test('Bundle pricing keeps mouse base price at 4000 TL and adds pad deltas accurately', () => {
  const mouseOnly = calculateBundlePricing('karbon-siyah', 'mouse-only', 1);
  assert.equal(mouseOnly.unitPriceTry, 4000);
  assert.equal(mouseOnly.totalPriceTry, 4000);

  const flexSet = calculateBundlePricing('titanyum-gumus', 'flex-pad', 2);
  assert.equal(flexSet.mousePriceTry, 4000);
  assert.equal(flexSet.padPriceTry, 1490);
  assert.equal(flexSet.unitPriceTry, 5490);
  assert.equal(flexSet.totalPriceTry, 10980);
});

test('Ergonomics calculator evaluates fit score within valid range', () => {
  const res = evaluateErgonomics('claw', 18.5);
  assert.ok(res.fitScore >= 90 && res.fitScore <= 100);
  assert.equal(res.fitLabel, 'Mükemmel Uyum');
});
