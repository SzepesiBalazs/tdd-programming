//export default class PasswordValidator{
//constructor(){}
//}

export default function validatePassword(password) {
  return containsLetter(password) && lengthValidator(password);
}

function containsLetter(password) {
  return /^(?=.*[a-zA-Z]).*$/.test(password);
}

function lengthValidator(password) {
  return password.length >= 8;
}
