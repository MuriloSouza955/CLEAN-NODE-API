import type { AccountModel } from '../../../domain/models/account'
import type { AuthenticationModel } from '../../../domain/usecases/authentication'
import type { LoadAccountByEmailRepository } from '../../protocols/db/load-acccount-by-email-repository'
import { DbAuthentication } from './db-authentication'

const makeFakeAccount = (): AccountModel => ({
  id: 'any_id',
  name: 'any_name',
  email: 'any_email@mail.com',
  password: 'any_password'
})

const makeFakeAuthentication = (): AuthenticationModel => ({
  email: 'any_email@mail.com',
  password: 'any_password'
})

const makeLoadAccountByEmailRepositiry = (): LoadAccountByEmailRepository => {
  class LoadAccountByEnmailRepositoryStub implements LoadAccountByEmailRepository {
    async load (email: string): Promise<AccountModel | null> {
      return await new Promise(resolve => { resolve(makeFakeAccount()) })
    }
  }
  return new LoadAccountByEnmailRepositoryStub()
}

interface SutTypes {
  sut: DbAuthentication
  loadAccountByEnmailRepositoryStub: LoadAccountByEmailRepository
}

const makeSut = (): SutTypes => {
  const loadAccountByEnmailRepositoryStub = makeLoadAccountByEmailRepositiry()
  const sut = new DbAuthentication(loadAccountByEnmailRepositoryStub)
  return {
    sut,
    loadAccountByEnmailRepositoryStub
  }
}

describe('DbAuthentication UseCase', () => {
  test('Should call LoadAccountByEmailRepositiry with correct email', async () => {
    const { sut, loadAccountByEnmailRepositoryStub } = makeSut()
    const loadSpy = jest.spyOn(loadAccountByEnmailRepositoryStub, 'load')
    await sut.auth(makeFakeAuthentication())
    expect(loadSpy).toHaveBeenCalledWith('any_email@mail.com')
  })

  test('Should throw if LoadAccountByEmailRepositiry throws', async () => {
    const { sut, loadAccountByEnmailRepositoryStub } = makeSut()
    jest.spyOn(loadAccountByEnmailRepositoryStub, 'load').mockReturnValueOnce(new Promise((resolve, reject) => { reject(new Error()) }))
    const promise = sut.auth(makeFakeAuthentication())
    await expect(promise).rejects.toThrow()
  })

  test('Should return null if LoadAccountByEmailRepositiry returns null', async () => {
    const { sut, loadAccountByEnmailRepositoryStub } = makeSut()
    jest.spyOn(loadAccountByEnmailRepositoryStub, 'load').mockReturnValueOnce(new Promise(resolve => { resolve(null) }))
    const accessToken = await sut.auth(makeFakeAuthentication())
    expect(accessToken).toBeNull()
  })
})
