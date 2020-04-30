interface IAnswer {
  text: string;
  votes: { length: number; didVote: boolean } | Array<string>;
}

export default IAnswer;
