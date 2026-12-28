const form = document.getElementById('application-form');
const errorSummary = document.getElementById('error-summary');
const errorList = document.getElementById('error-list');
const confirmation = document.getElementById('confirmation');
const reference = document.getElementById('reference');

const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTCODE_FORMAT = /^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/i;

// Returns a list of error messages. An empty list means the form is valid.
function validate(values) {
  const errors = [];
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const postcode = values.postcode.trim();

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
