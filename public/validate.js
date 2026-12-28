// The rules for the form. Used by app.js in the browser and by the unit tests in Node.

// Words joined by single dots, then @, then a domain. Letters can have accents.
const EMAIL_NAME = /^[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+(\.[\p{L}\p{N}!#$%&'*+/=?^_`{|}~-]+)*$/u;
const EMAIL_DOMAIN = /^([\p{L}\p{N}]([\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}[\p{L}\p{N}-]*[\p{L}\p{N}]$/u;

function isEmail(text) {
  const [name, domain, ...rest] = text.split('@');
  return rest.length === 0 && EMAIL_NAME.test(name) && EMAIL_DOMAIN.test(domain ?? '');
}

const POSTCODE_FORMAT = /^[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/i;
// Spaces, hyphens, dashes, brackets and full stops do not change which postcode it is.
const POSTCODE_PUNCTUATION = /[\s\-–—().]/g;
const MINIMUM_AGE = 16;
const AGE_LIMIT = 120; // catches mistyped years, such as 1098 for 1998

// Returns the date, or null if it does not exist (for example 31 February).
function parseDate(day, month, year) {
  if (!/^\d{1,2}$/.test(day) || !/^\d{1,2}$/.test(month) || !/^\d{4}$/.test(year)) {
    return null;
  }

  // Date quietly turns 31 February into 3 March, so check that nothing moved.
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  const isSameDate =
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day);
  return isSameDate ? date : null;
}

// Age in whole years. Someone is 16 from the start of their 16th birthday.
function ageOn(today, dateOfBirth) {
  const years = today.getFullYear() - dateOfBirth.getFullYear();
  const birthdayThisYear = new Date(
    today.getFullYear(),
    dateOfBirth.getMonth(),
    dateOfBirth.getDate(),
  );
  return today < birthdayThisYear ? years - 1 : years;
}

// Returns a list of { field, message }. An empty list means the form is valid.
// "today" can be passed in so that tests can use a fixed date.
export function validate(values, today = new Date()) {
  const errors = [];
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const postcode = values.postcode.replace(POSTCODE_PUNCTUATION, '');
  const day = values.dobDay.trim();
  const month = values.dobMonth.trim();
  const year = values.dobYear.trim();

  if (!fullName) {
    errors.push({ field: 'fullName', message: 'Enter your full name' });
  }

  if (!email) {
    errors.push({ field: 'email', message: 'Enter your email address' });
  } else if (!isEmail(email)) {
    errors.push({ field: 'email', message: 'Enter an email address in the correct format' });
  }

  if (!postcode) {
    errors.push({ field: 'postcode', message: 'Enter your postcode' });
  } else if (!POSTCODE_FORMAT.test(postcode)) {
    errors.push({ field: 'postcode', message: 'Enter a real UK postcode' });
  }

  if (!day || !month || !year) {
    errors.push({ field: 'dateOfBirth', message: 'Enter your date of birth' });
  } else {
    const dateOfBirth = parseDate(day, month, year);
    if (!dateOfBirth) {
      errors.push({ field: 'dateOfBirth', message: 'Date of birth must be a real date' });
    } else if (ageOn(today, dateOfBirth) < MINIMUM_AGE) {
      errors.push({ field: 'dateOfBirth', message: 'You must be 16 or over to apply' });
    } else if (ageOn(today, dateOfBirth) >= AGE_LIMIT) {
      errors.push({ field: 'dateOfBirth', message: 'Date of birth must be in the last 120 years' });
    }
  }

  return errors;
}
