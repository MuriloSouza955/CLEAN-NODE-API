import { RequiredFieldValidation } from '../../presentation/helpers/validators/required-field-composite'
import { ValidationComposite } from '../../presentation/helpers/validators/validation-composite'
import type { Validation } from '../../presentation/helpers/validators/validation'

export const makeSignupValidation = (): ValidationComposite => {
  const validations: Validation[] = []
  for (const field of ['name', 'email', 'password', 'passwordConfirmation']) {
    validations.push(new RequiredFieldValidation(field))
  }
  return new ValidationComposite([
    new RequiredFieldValidation('name'),
    new RequiredFieldValidation('email'),
    new RequiredFieldValidation('password'),
    new RequiredFieldValidation('passwordConfirmation')
  ])
}
