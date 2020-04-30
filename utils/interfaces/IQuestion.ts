interface IQuestion {
  _id: any;
  no: number;
  text: string;
  answers: Array<{
    text: string;
    votes: Array<string> | Array<{ length: number }>;
  }>;
  options: {
    multipleChoice: boolean;
  };
}

export default IQuestion;
