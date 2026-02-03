import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { Account, LabelTag } from '@/types/account'

const STORAGE_KEY = 'saasoft_accounts'

const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

const parseLabels = (input: string): LabelTag[] => {
  if (!input || !input.trim()) {
    return []
  }
  return input
    .split(';')
    .map((label) => label.trim())
    .filter((label) => label.length > 0)
    .map((text) => ({ text }))
}

const loadFromStorage = (): Account[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch {
    console.error('Failed to load accounts from localStorage')
  }
  return []
}

const saveToStorage = (accounts: Account[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts))
  } catch {
    console.error('Failed to save accounts to localStorage')
  }
}

export const useAccountsStore = defineStore('accounts', () => {
  const accounts = ref<Account[]>(loadFromStorage())

  watch(
    accounts,
    (newAccounts) => {
      saveToStorage(newAccounts)
    },
    { deep: true },
  )

  const createEmptyAccount = (): Account => {
    return {
      id: generateId(),
      labels: [],
      type: null,
      login: '',
      password: null,
    }
  }

  const addAccount = (): void => {
    accounts.value.push(createEmptyAccount())
  }

  const removeAccount = (id: string): void => {
    const index = accounts.value.findIndex((acc) => acc.id === id)
    if (index !== -1) {
      accounts.value.splice(index, 1)
    }
  }

  const updateAccount = (id: string, data: Partial<Account>): void => {
    const account = accounts.value.find((acc) => acc.id === id)
    if (account) {
      if (data.labels !== undefined) account.labels = data.labels
      if (data.type !== undefined) {
        account.type = data.type
        if (data.type === 'LDAP') {
          account.password = null
        }
      }
      if (data.login !== undefined) account.login = data.login
      if (data.password !== undefined) account.password = data.password
    }
  }

  const updateLabelsFromString = (id: string, input: string): void => {
    updateAccount(id, { labels: parseLabels(input) })
  }

  const getLabelsAsString = (account: Account): string => {
    return account.labels.map((l) => l.text).join('; ')
  }

  return {
    accounts,
    addAccount,
    removeAccount,
    updateAccount,
    updateLabelsFromString,
    getLabelsAsString,
    parseLabels,
  }
})
