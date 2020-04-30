interface IQuestion {
  _id: any;
  no: number;
  text: string;
  answers: Array<{
    _id: string;
    text: string;
    votes: Array<string>;
  }>;
  options: {
    multipleChoice: boolean;
  };
}

export default IQuestion;
