const form = document.getElementById('application-form');
const errorSummary = document.getElementById('error-summary');
const errorList = document.getElementById('error-list');
const confirmation = document.getElementById('confirmation');
const reference = document.getElementById('reference');

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTCODE_FORMAT = /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i;
const MINIMUM_AGE = 16;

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

// Returns a list of error messages. An empty list means the form is valid.
function validate(values, today = new Date()) {
  const errors = [];
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const postcode = values.postcode.trim();
  const day = values.dobDay.trim();
  const month = values.dobMonth.trim();
  const year = values.dobYear.trim();

  if (!fullName) {
    errors.push('Enter your full name');
  }

  if (!email) {
    errors.push('Enter your email address');
  } else if (!EMAIL_FORMAT.test(email)) {
    errors.push('Enter an email address in the correct format');
  }

  if (!postcode) {
    errors.push('Enter your postcode');
  } else if (!POSTCODE_FORMAT.test(postcode)) {
    errors.push('Enter a real UK postcode');
  }

  if (!day || !month || !year) {
    errors.push('Enter your date of birth');
  } else {
    const dateOfBirth = parseDate(day, month, year);
    if (!dateOfBirth) {
      errors.push('Date of birth must be a real date');
    } else if (ageOn(today, dateOfBirth) < MINIMUM_AGE) {
      errors.push('You must be 16 or over to apply');
    }
  }

  return errors;
}

function createReference() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const randomNumbers = crypto.getRandomValues(new Uint32Array(6));
  return 'LIB-' + Array.from(randomNumbers, (n) => characters[n % characters.length]).join('');
}

function showErrors(errors) {
  errorList.replaceChildren(
    ...errors.map((message) => {
      const item = document.createElement('li');
      item.textContent = message;
      return item;
    }),
  );
  errorSummary.hidden = false;
}

function showConfirmation() {
  errorSummary.hidden = true;
  form.hidden = true;
  reference.textContent = createReference();
  confirmation.hidden = false;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const errors = validate(Object.fromEntries(new FormData(form)));

  if (errors.length > 0) {
    showErrors(errors);
  } else {
    showConfirmation();
  }
});
