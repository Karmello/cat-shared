import IVote from "./IVote";

interface IAnswer {
  text: string;
  votes: IVote | Array<string>;
}

export default IAnswer;
