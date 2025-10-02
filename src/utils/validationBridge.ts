import * as localValidations from "./localValidations";

let validateEmail: typeof localValidations.validateEmail;
let validatePassword: typeof localValidations.validatePassword;

try {
  // @ts-ignore
  const hostValidations = require("host/validations");
  validateEmail = hostValidations.validateEmail || localValidations.validateEmail;
  validatePassword = hostValidations.validatePassword || localValidations.validatePassword;
} catch {
  validateEmail = localValidations.validateEmail;
  validatePassword = localValidations.validatePassword;
}

export { validateEmail, validatePassword };
