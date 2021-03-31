import hasCredentialAllCharsValid from './'

describe('hasCredentialAllCharsValid', () => {
  //
  it('abc => true', () => {
    expect(hasCredentialAllCharsValid('abc')).toBeTruthy()
  })
})
