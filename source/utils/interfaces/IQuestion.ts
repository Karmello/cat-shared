import { ObjectId } from 'mongodb'

interface IQuestion {
  _id: ObjectId | string
  creatorId: ObjectId | string
  createdAt: number
  categories: string[]
  text: string
  options: string[]
  correctOptions: number[]
  // additions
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
