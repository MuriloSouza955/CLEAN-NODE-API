import type { AccountModel } from '../../../domain/models/account'
import type { LoadAccountByEmailRepository } from '../../protocols/load-acccount-by-email-repository'
import { DbAuthentication } from './db-authentication'

describe('DbAuthentication UseCase', () => {
  test('Should call LoadAccountByEmailRepositiry with correct email', async () => {
    class LoadAccountByEnmailRepositoryStub implements LoadAccountByEmailRepository {
      async load (email: string): Promise<AccountModel> {
        const account: AccountModel = {
          id: 'any_id',
          name: 'any_name',
          email: 'any_email@mail.com',
          password: 'any_password'
        }
        return await new Promise(resolve => { resolve(account) })
      }
    }
    const loadAccountByEnmailRepositoryStub = new LoadAccountByEnmailRepositoryStub()
    const sut = new DbAuthentication(loadAccountByEnmailRepositoryStub)
    const loadSpy = jest.spyOn(loadAccountByEnmailRepositoryStub, 'load')
    await sut.auth({
      email: 'any_email@mail.com',
      password: 'any_password'
    })
    expect(loadSpy).toHaveBeenCalledWith('any_email@mail.com')
  })
})
