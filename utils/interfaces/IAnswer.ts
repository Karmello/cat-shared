interface IAnswer {
  text: string;
  votes: Array<string> | { length: number; didVote: boolean };
}

export default IAnswer;
