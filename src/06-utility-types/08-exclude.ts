type StringOrNumber = string | number
type NumberOnly = Exclude<StringOrNumber, string>