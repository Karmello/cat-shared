import { ObjectId } from 'mongodb'

import QuestionType from '../enums/QuestionType'

interface IQuestion {
  _id: ObjectId | string
  creatorId: ObjectId | string
  createdAt: number
  type: QuestionType
  category: string
  text: string
  options: string[]
  correctOptions: number[]
  explanation: string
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
