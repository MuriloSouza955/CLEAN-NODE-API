import { MissingParamError } from '../../errors'
import type { Validation } from '../../protocols/validation'
import { ValidationComposite } from './validation-composite'

describe('Validation Composite', () => {
  test('Should return an error if any validation fails', () => {
    class ValidationSpy implements Validation {
      validate (input: any): Error | null {
        return new MissingParamError('field')
      }
    }
    const sut = new ValidationComposite([new ValidationSpy()])
    const error = sut.validate({ field: 'any_value' })
    expect(error).toEqual(new MissingParamError('field'))
  })
})
