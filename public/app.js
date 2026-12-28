import { validate } from './validate.js';

const form = document.getElementById('application-form');
const errorSummary = document.getElementById('error-summary');
const errorList = document.getElementById('error-list');
const confirmation = document.getElementById('confirmation');
const reference = document.getElementById('reference');

function createReference() {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const randomNumbers = crypto.getRandomValues(new Uint32Array(6));
  return 'LIB-' + Array.from(randomNumbers, (n) => characters[n % characters.length]).join('');
}

function showErrors(errors) {
  errorList.replaceChildren(
    ...errors.map(({ message }) => {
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
