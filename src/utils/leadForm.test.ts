import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppLeadUrl,
  normalizeIndianPhone,
  validateCallbackLead,
} from './leadForm';

test('normalizeIndianPhone handles +91, leading 0, spaces, and dashes', () => {
  assert.equal(normalizeIndianPhone('+91 98765-43210'), '9876543210');
  assert.equal(normalizeIndianPhone('09876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('98765 43210'), '9876543210');
});

test('validateCallbackLead rejects empty or invalid fields', () => {
  const invalid = validateCallbackLead({
    name: 'A',
    grade: '',
    phone: '12345',
    preferredTime: '',
  });
  assert.equal(invalid.isValid, false);
  assert.equal(invalid.errors.name, 'nameRequired');
  assert.equal(invalid.errors.grade, 'gradeRequired');
  assert.equal(invalid.errors.phone, 'phoneInvalid');
  assert.equal(invalid.errors.time, 'timeRequired');
});

test('validateCallbackLead accepts valid Indian mobile and builds wa.me URL', () => {
  const input = {
    name: 'Aarav Patil',
    grade: 'Std. 11th Science (HSC + JEE / NEET / CET)',
    phone: '+91 98765 43210',
    preferredTime: 'Morning (7:00 AM – 11:00 AM)',
    notes: 'Interested in MHT-CET batch',
  };
  const result = validateCallbackLead(input);
  assert.equal(result.isValid, true);
  assert.equal(result.normalizedPhone, '9876543210');

  const url = buildWhatsAppLeadUrl('919422012345', input, result.normalizedPhone);
  assert.ok(url.startsWith('https://wa.me/919422012345?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Aarav Patil/);
  assert.match(decoded, /\+91 9876543210/);
  assert.match(decoded, /Interested in MHT-CET batch/);
});
