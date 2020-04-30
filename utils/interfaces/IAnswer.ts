import IVote from "./IVote";

interface IAnswer {
  text: string;
  votes: IVote | string[];
}

export default IAnswer;
