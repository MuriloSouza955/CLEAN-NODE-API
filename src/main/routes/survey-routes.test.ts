import request from 'supertest'
import { app } from '../config/app'
import { MongoHelper } from '../../infra/db/mongodb/helpers/mongo-helper'
import { type Collection } from 'mongodb'
import { sign } from 'jsonwebtoken'
import env from '../config/env'

let surveyCollection: Collection
let accountCollection: Collection

describe('Survey Routes', () => {
  beforeAll(async () => {
    if (!process.env.MONGO_URL) {
      throw new Error('MONGO_URL is not set')
    }
    await MongoHelper.connect(process.env.MONGO_URL)
  })
  afterAll(async () => {
    await MongoHelper.disconnect()
  })

  beforeEach(async () => {
    surveyCollection = await MongoHelper.getCollection('surveys')
    await surveyCollection.deleteMany({})
    accountCollection = await MongoHelper.getCollection('accounts')
    await accountCollection.deleteMany({})
  })

  describe('POST /surveys', () => {
    test('Should return 403 on survey without accessToken', async () => {
      await request(app)
        .post('/api/surveys')
        .send({
          question: 'Question',
          answers: [{
            text: 'Answer 1',
            image: 'http://image-name.com'
          },
          {
            text: 'Answer 2'
          }]
        })
        .expect(403)
    })

    test('Should return 204 on survey with valid accessToken', async () => {
      const res = await accountCollection.insertOne({
        name: 'Murilo',
        email: 'murilo@mail.com',
        password: '12345',
        role: 'admin'
      })
      const accessToken = sign(res.insertedId.toString(), env.jwtSecret)
      await accountCollection.updateOne({
        _id: res.insertedId
      }, {
        $set: {
          accessToken
        }
      })
      await request(app)
        .post('/api/surveys')
        .set('x-access-token', accessToken)
        .send({
          question: 'Question',
          answers: [{
            text: 'Answer 1',
            image: 'http://image-name.com'
          },
          {
            text: 'Answer 2'
          }]
        })
        .expect(204)
    })
  })

  describe('GET /surveys', () => {
    test('Should return 403 on loaf survey without accessToken', async () => {
      await request(app)
        .get('/api/surveys')
        .expect(403)
    })
  })

  test('Should return 200 on load survey with valid accessToken', async () => {
    const res = await accountCollection.insertOne({
      name: 'Murilo',
      email: 'murilo@mail.com',
      password: '12345'
    })
    const accessToken = sign(res.insertedId.toString(), env.jwtSecret)
    await accountCollection.updateOne({
      _id: res.insertedId
    }, {
      $set: {
        accessToken
      }
    })
    await surveyCollection.insertMany([{
      question: 'any_question',
      answers: [{
        image: 'any_image',
        answer: 'any_answer'
      }],
      date: new Date()
    }])
    await request(app)
      .get('/api/surveys')
      .set('x-access-token', accessToken)
      .expect(200)
  })
})
