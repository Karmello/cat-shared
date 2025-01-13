import { ObjectId } from 'mongodb'

import QuestionType from '../enums/QuestionType'

interface IQuestion {
  _id: ObjectId | string
  creatorId: ObjectId | string
  createdAt: number
  type: QuestionType
  categories: string[]
  text: string
  options: string[]
  correctOptions: number[]
  // meta
  isRequestorFollowing?: boolean
  requestorAnsweredAt?: number
  submittedTimes?: number
  answeredStats?: {
    all: {
      [key: number]: number
    }
    byRequestor: number[]
  }
}

export default IQuestion
