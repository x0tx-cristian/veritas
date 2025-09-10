
export interface TriviaQuestion {
  question_id: number;
  question_text: string;
  options: string[];
  correct_option: string;
}

export interface Trivia {
  trivia_id: number;
  trivia_title: string;
  questions: TriviaQuestion[];
}
