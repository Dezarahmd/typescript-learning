type StringOrNumber = string | number
type StringOnly = Extract<StringOrNumber, string>

