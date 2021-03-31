export default (value: string, isPassword?: boolean): boolean =>
  (isPassword && new RegExp(/^([a-zA-Z0-9_!@#$%-+=?]+)$/).test(value)) ||
  new RegExp(/^([a-zA-Z0-9_]+)$/).test(value)
