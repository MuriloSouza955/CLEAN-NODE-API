import type { Router } from 'express'
import { adaptRoute } from '../adapter/express-routes'
import { makeSignupController } from '../factories/signup'

export default (router: Router): void => {
  router.post('/signup', adaptRoute(makeSignupController()))
}
