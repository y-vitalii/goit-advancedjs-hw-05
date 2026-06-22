import { concatenateStrings } from './concatenation';

const button = document.querySelector<HTMLButtonElement>('#concat-button');
const firstNameInput = document.querySelector<HTMLInputElement>('#first-name');
const lastNameInput = document.querySelector<HTMLInputElement>('#last-name');

button?.addEventListener('click', () => {
  const firstName = firstNameInput?.value ?? '';
  const lastName = lastNameInput?.value ?? '';

  concatenateStrings(firstName, lastName);
});
