import {
  RequiredFieldValidation,
  ValidationComposite,
  CompareFieldsValidation,
  EmailValidation
} from '../../../../validation/validators'
import type { Validation } from '../../../../presentation/protocols'
import { EmailValidatorAdapter } from '../../../../validation/validators/email-validator-adapter'

export const makeSignupValidation = (): ValidationComposite => {
  const validations: Validation[] = []
  for (const field of ['name', 'email', 'password', 'passwordConfirmation']) {
    validations.push(new RequiredFieldValidation(field))
  }
  validations.push(
    new CompareFieldsValidation('password', 'passwordConfirmation')
  )
  validations.push(new EmailValidation('email', new EmailValidatorAdapter()))
  return new ValidationComposite(validations)
}
