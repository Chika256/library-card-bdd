import { validate } from './validate.js';

const form = document.getElementById('application-form');
const errorSummary = document.getElementById('error-summary');
const errorList = document.getElementById('error-list');
const confirmation = document.getElementById('confirmation');
const confirmationHeading = document.getElementById('confirmation-heading');
const reference = document.getElementById('reference');

// Where each error goes: the inputs it is about (it links to the first), and the message next to them.
const FIELDS = {
  fullName: { inputs: ['full-name'], message: 'full-name-error' },
  email: { inputs: ['email'], message: 'email-error' },
  postcode: { inputs: ['postcode'], message: 'postcode-error' },
  dateOfBirth: { inputs: ['dob-day', 'dob-month', 'dob-year'], message: 'dob-error', hint: 'dob-hint' },
};

function createReference() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const randomNumbers = crypto.getRandomValues(new Uint32Array(6));
  return 'LIB-' + Array.from(randomNumbers, (n) => characters[n % characters.length]).join('');
}

// Shows the message next to a field, or clears it if there is no message.
function setFieldError(fieldName, text) {
  const field = FIELDS[fieldName];
  const inputs = field.inputs.map((id) => document.getElementById(id));
  const message = document.getElementById(field.message);

  message.textContent = text ?? '';
  message.hidden = !text;

  const describedBy = [field.hint, text && field.message].filter(Boolean).join(' ');
  if (describedBy) {
    inputs[0].setAttribute('aria-describedby', describedBy);
  } else {
    inputs[0].removeAttribute('aria-describedby');
  }
  for (const input of inputs) {
    input.setAttribute('aria-invalid', String(Boolean(text)));
  }
}

function createErrorLink({ field, message }) {
  const inputId = FIELDS[field].inputs[0];
  const link = document.createElement('a');
  link.href = `#${inputId}`;
  link.textContent = message;
  link.addEventListener('click', (event) => {
    event.preventDefault();
    document.getElementById(inputId).focus();
  });

  const item = document.createElement('li');
  item.append(link);
  return item;
}

function showErrors(errors) {
  for (const fieldName of Object.keys(FIELDS)) {
    setFieldError(fieldName, errors.find((error) => error.field === fieldName)?.message);
  }
  errorList.replaceChildren(...errors.map(createErrorLink));
  errorSummary.hidden = false;
  errorSummary.focus();
}

function showConfirmation() {
  errorSummary.hidden = true;
  form.hidden = true;
  reference.textContent = createReference();
  confirmation.hidden = false;
  confirmationHeading.focus();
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
