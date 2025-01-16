enum ApiUrlPath {
  // account
  ActivateAccount = '/account/activate',
  DeactivateAccount = '/account/deactivate',
  EnablePasswordRecovery = '/account/password-recovery',
  GetActivationLink = '/account/activation-link',
  GetDeactivationLink = '/account/deactivation-link',
  GetRecoveryLink = '/account/recovery-link',
  MakePayment = '/account/payment',

  // user
  AuthenticateUser = '/user/authenticate',
  GetTopUsers = '/users/top',
  GetUser = '/user',
  GetUserActivity = '/user/activity',
  RecoverPassword = '/user/password/recover',
  RegisterUser = '/user/register',
  UpdatePassword = '/user/password/update',
  UpdateUser = '/user/update',
  UpdateAvatar = '/user/avatar/update',

  // question
  CreateQuestion = '/question/create',
  DeleteQuestion = '/question/delete',
  GetQuestion = '/question',
  GetQuestionCategories = '/question/categories',
  GetQuestionProposal = '/question/proposal',
  AcceptQuestionProposal = '/question/proposal/accept',

  // questions
  GetQuestions = '/questions',
  GetRandomQuestions = '/questions/random',
  GetProposedQuestions = '/questions/proposed',
  RejectProposedQuestions = '/questions/proposed/reject',

  // answer
  CreateAnswer = '/answer/create',

  // follow
  CreateFollow = '/follow/create',
  DeleteFollow = '/follow/delete',

  // report
  CreateReport = '/report/create',

  // other
  GetCountries = '/countries',
  GetInfo = '/',
  GetStats = '/stats',
}

export default ApiUrlPath
