interface IAnswer {
  text: string;
  votes: Array<string> | Array<{ length: number; didVote: boolean }>;
}

export default IAnswer;
