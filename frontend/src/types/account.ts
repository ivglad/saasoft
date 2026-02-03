export interface LabelTag {
  text: string
}

export type AccountType = 'LDAP' | 'LOCAL'

export interface Account {
  id: string
  labels: LabelTag[]
  type: AccountType | null
  login: string
  password: string | null
}

export interface AccountValidationErrors {
  type?: string
  login?: string
  password?: string
}
