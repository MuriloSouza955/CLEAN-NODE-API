import type { AccountModel } from '../../../domain/models/account'

export interface LoadAccountByEmailRepository {
  load: (mail: string) => Promise<AccountModel | null>
}
