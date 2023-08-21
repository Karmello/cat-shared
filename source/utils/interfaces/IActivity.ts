import { ObjectId } from 'mongodb'

interface IActivity {
  _id: ObjectId | string
  text: string
  createdAt?: number
  answeredAt?: number
  terminatedAt?: number
  reportedAt?: number
}

export default IActivity
