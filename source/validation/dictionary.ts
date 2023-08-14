import Lang from '../utils/enums/Lang'

const dict = {
  requiredMsg: {
    [Lang.EN]: 'is required',
    [Lang.PL]: 'jest polem wymaganym',
  },
  invalidCharMsg: {
    [Lang.EN]: 'contains invalid character(s)',
    [Lang.PL]: 'ma niedozwolone znaki',
  },
  invalidMsg: {
    [Lang.EN]: 'is invalid',
    [Lang.PL]: 'ma niewłaściwą wartość',
  },
  incorrectMsg: {
    [Lang.EN]: 'is incorrect',
    [Lang.PL]: 'ma niewłaściwą wartość',
  },
  incorrectCredentialsMsg: {
    [Lang.EN]: 'Incorrect credentials',
    [Lang.PL]: 'Niepoprawne dane',
  },
  incorrectPassword: {
    [Lang.EN]: 'Incorrect password',
    [Lang.PL]: 'Niepoprawne hasło',
  },
  alreadyTakenMsg: {
    [Lang.EN]: 'is already taken',
    [Lang.PL]: 'jest w użyciu',
  },
  noSuchEmail: {
    [Lang.EN]: 'no such email',
    [Lang.PL]: 'adresu nie ma w bazie',
  },
  getMinLengthMsg: (min: number) => {
    return {
      [Lang.EN]: `must be ${min} character${min !== 1 ? 's' : ''} at min`,
      [Lang.PL]: `minimalna ilość znaków: ${min}`,
    }
  },
  getMaxLengthMsg: (max: number) => {
    return {
      [Lang.EN]: `must be ${max} character${max !== 1 ? 's' : ''} at max`,
      [Lang.PL]: `maksymalna ilość znaków: ${max}`,
    }
  },
}

export default dict
