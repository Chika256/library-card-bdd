import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validate } from '../../public/validate.js';

const TODAY = new Date(2026, 5, 15, 12, 0); // midday on 15 June 2026

const VALID = {
  fullName: 'Chika Edaki',
  email: 'chika@example.com',
  postcode: 'IG8 7AD',
  dobDay: '27',
  dobMonth: '3',
  dobYear: '1998',
};

// Checks a form that is valid except for the given changes.
function messagesFor(changes, today = TODAY) {
  return validate({ ...VALID, ...changes }, today).map((error) => error.message);
}

function messagesForDate(date, today = TODAY) {
  const [dobDay, dobMonth, dobYear] = date.split('/');
  return messagesFor({ dobDay, dobMonth, dobYear }, today);
}

describe('validate', () => {
  it('accepts valid details', () => {
    assert.deepEqual(validate(VALID, TODAY), []);
  });

  it('lists every missing answer in the order of the form', () => {
    const empty = { fullName: '', email: '', postcode: '', dobDay: '', dobMonth: '', dobYear: '' };
    assert.deepEqual(validate(empty, TODAY), [
      { field: 'fullName', message: 'Enter your full name' },
      { field: 'email', message: 'Enter your email address' },
      { field: 'postcode', message: 'Enter your postcode' },
      { field: 'dateOfBirth', message: 'Enter your date of birth' },
    ]);
  });

  it('treats an answer made only of spaces as missing', () => {
    assert.deepEqual(messagesFor({ fullName: '   ' }), ['Enter your full name']);
  });

  it('ignores spaces before and after an answer', () => {
    assert.deepEqual(messagesFor({ email: '  chika@example.com ', postcode: ' IG8 7AD  ' }), []);
  });
});

describe('full name', () => {
  for (const fullName of ["Siobhán O'Brien", 'Zoë', 'Anne-Marie Smith', '李小龍']) {
    it(`accepts ${fullName}`, () => assert.deepEqual(messagesFor({ fullName }), []));
  }
});

describe('email address', () => {
  for (const email of ['a@b.co', 'first.last+library@mail.example.co.uk']) {
    it(`accepts ${email}`, () => assert.deepEqual(messagesFor({ email }), []));
  }

  for (const email of ["o'brien@example.com", 'a_b-c@my-library.org', 'jos\u00e9@ex\u00e4mple.com', 'a@xn--exmple-cua.com']) {
    it(`accepts ${email}`, () => assert.deepEqual(messagesFor({ email }), []));
  }

  // Typing mistakes that used to be accepted (bug #6)
  for (const email of [
    'test@example..com',
    'test@example.com,',
    'test@example.com.',
    '.test@example.com',
    'te..st@example.com',
    'te,st@example.com',
    '<test@example.com>',
    'test@-example.com',
    'test@.example.com',
    'test@example.c',
  ]) {
    it(`rejects ${email}`, () =>
      assert.deepEqual(messagesFor({ email }), ['Enter an email address in the correct format']));
  }

  for (const email of ['not-an-email', 'chika@', '@example.com', 'chika@example', 'chi ka@example.com', 'a@b@example.com']) {
    it(`rejects ${email}`, () =>
      assert.deepEqual(messagesFor({ email }), ['Enter an email address in the correct format']));
  }
});

describe('postcode', () => {
  // One example of each standard UK format, then lower case and no space
  for (const postcode of ['M1 1AE', 'M60 1NW', 'CR2 6XH', 'DN55 1PT', 'W1A 1HQ', 'EC1A 1BB', 'ig8 7ad', 'IG87AD']) {
    it(`accepts ${postcode}`, () => assert.deepEqual(messagesFor({ postcode }), []));
  }

  // Extra spaces and punctuation, often picked up by pasting an address (bug #5)
  for (const postcode of ['IG8  7AD', 'I G8 7AD', 'IG8\u00a07AD', 'IG8-7AD', 'IG8–7AD', '(IG8 7AD)', 'IG8 7AD.']) {
    it(`accepts ${JSON.stringify(postcode)}`, () => assert.deepEqual(messagesFor({ postcode }), []));
  }

  it('treats a postcode made only of punctuation as missing', () => {
    assert.deepEqual(messagesFor({ postcode: ' - ' }), ['Enter your postcode']);
  });

  for (const postcode of ['12345', 'IG8', 'IG8 7A', 'IG8 7ADX', 'IG8/7AD', '90210-1234']) {
    it(`rejects ${postcode}`, () =>
      assert.deepEqual(messagesFor({ postcode }), ['Enter a real UK postcode']));
  }
});

describe('date of birth', () => {
  it('accepts someone who turns 16 today', () => {
    assert.deepEqual(messagesForDate('15/6/2010'), []);
  });

  it('accepts someone at the first moment of their 16th birthday', () => {
    assert.deepEqual(messagesForDate('15/6/2010', new Date(2026, 5, 15, 0, 0)), []);
  });

  it('rejects someone who turns 16 tomorrow', () => {
    assert.deepEqual(messagesForDate('16/6/2010'), ['You must be 16 or over to apply']);
  });

  it('rejects a date in the future', () => {
    assert.deepEqual(messagesForDate('1/1/2030'), ['You must be 16 or over to apply']);
  });

  // Bug #7: there was no oldest age, so 1098 was accepted
  it('accepts someone who turns 120 tomorrow', () => {
    assert.deepEqual(messagesForDate('16/6/1906'), []);
  });

  it('rejects someone who would be 120 today', () => {
    assert.deepEqual(messagesForDate('15/6/1906'), ['Date of birth must be in the last 120 years']);
  });

  it('works for someone born on 29 February', () => {
    assert.deepEqual(messagesForDate('29/2/2012', new Date(2028, 1, 28)), ['You must be 16 or over to apply']);
    assert.deepEqual(messagesForDate('29/2/2012', new Date(2028, 1, 29)), []);
  });

  it('accepts leading zeros', () => {
    assert.deepEqual(messagesForDate('07/03/1998'), []);
  });

  for (const date of ['29/2/2023', '31/2/2000', '31/4/2000', '0/1/2000', '1/13/2000', '1/1/98', 'a/b/cccc', '-1/1/2000']) {
    it(`rejects ${date} because it is not a real date`, () =>
      assert.deepEqual(messagesForDate(date), ['Date of birth must be a real date']));
  }

  for (const date of ['/3/1998', '27//1998', '27/3/']) {
    it(`treats the incomplete date ${date} as missing`, () =>
      assert.deepEqual(messagesForDate(date), ['Enter your date of birth']));
  }
});
