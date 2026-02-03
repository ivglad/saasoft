<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Password from 'primevue/password'
import Button from 'primevue/button'
import type { Account, AccountType, AccountValidationErrors } from '@/types/account'
import { useAccountsStore } from '@/stores/accounts'

interface Props {
  account: Account
}

const props = defineProps<Props>()
const emit = defineEmits<{
  remove: [id: string]
}>()

const store = useAccountsStore()

const labelsInput = ref(store.getLabelsAsString(props.account))
const localLogin = ref(props.account.login)
const localPassword = ref(props.account.password || '')
const localType = ref<AccountType | null>(props.account.type)

const errors = ref<AccountValidationErrors>({})
const touched = ref({
  type: false,
  login: false,
  password: false,
})

const accountTypeOptions = [
  { label: 'LDAP', value: 'LDAP' as AccountType },
  { label: 'Локальная', value: 'LOCAL' as AccountType },
]

const showPassword = computed(() => localType.value === 'LOCAL')

const hasErrors = computed(() => {
  return Object.keys(errors.value).length > 0
})

const validate = () => {
  const newErrors: AccountValidationErrors = {}

  if (touched.value.type && !localType.value) {
    newErrors.type = 'Выберите тип записи'
  }

  if (touched.value.login && !localLogin.value.trim()) {
    newErrors.login = 'Введите логин'
  }

  if (touched.value.password && localType.value === 'LOCAL' && !localPassword.value.trim()) {
    newErrors.password = 'Введите пароль'
  }

  errors.value = newErrors
}

const handleLabelsBlur = () => {
  store.updateLabelsFromString(props.account.id, labelsInput.value)
}

const handleTypeChange = (value: AccountType | null) => {
  localType.value = value
  touched.value.type = true
  store.updateAccount(props.account.id, { type: value })
  if (value === 'LDAP') {
    localPassword.value = ''
    store.updateAccount(props.account.id, { password: null })
    errors.value.password = undefined
  }
  validate()
}

const handleLoginBlur = () => {
  touched.value.login = true
  store.updateAccount(props.account.id, { login: localLogin.value })
  validate()
}

const handlePasswordBlur = () => {
  touched.value.password = true
  store.updateAccount(props.account.id, { password: localPassword.value || null })
  validate()
}

const handleRemove = () => {
  emit('remove', props.account.id)
}

watch(
  () => props.account,
  (newAccount) => {
    labelsInput.value = store.getLabelsAsString(newAccount)
    localLogin.value = newAccount.login
    localPassword.value = newAccount.password || ''
    localType.value = newAccount.type
  },
  { deep: true },
)
</script>

<template>
  <div class="neu-card p-4 sm:p-6" :class="{ 'neu-card-error': hasErrors }">
    <div class="flex flex-col sm:flex-row justify-between items-start gap-4">
      <div class="flex-1 grid grid-cols-1 gap-4 w-full">
        <div
          class="grid grid-cols-1 sm:grid-cols-[140px_1fr] items-start sm:items-center gap-2 sm:gap-4"
        >
          <label class="text-[15px] font-medium text-(--text-2)"> Метка: </label>
          <InputText
            v-model="labelsInput"
            placeholder="например: prod; admin"
            maxlength="50"
            class="neu-input w-full"
            @blur="handleLabelsBlur"
          />
        </div>

        <div
          class="grid grid-cols-1 sm:grid-cols-[140px_1fr] items-start sm:items-center gap-2 sm:gap-4"
        >
          <label class="text-[15px] font-medium text-(--text-2)">
            Тип записи:<span class="text-(--danger)">*</span>
          </label>
          <Select
            :modelValue="localType"
            :options="accountTypeOptions"
            optionLabel="label"
            optionValue="value"
            placeholder="Выберите тип"
            class="neu-select w-full sm:w-60"
            :class="{ 'neu-invalid': errors.type }"
            @update:modelValue="handleTypeChange"
          />
        </div>

        <div
          class="grid grid-cols-1 sm:grid-cols-[140px_1fr] items-start sm:items-center gap-2 sm:gap-4"
        >
          <label class="text-[15px] font-medium text-(--text-2)">
            Логин:<span class="text-(--danger)">*</span>
          </label>
          <InputText
            v-model="localLogin"
            placeholder="Введите логин"
            maxlength="100"
            class="neu-input w-full sm:w-80"
            :class="{ 'neu-invalid': errors.login }"
            @blur="handleLoginBlur"
          />
        </div>

        <div
          v-if="showPassword"
          class="grid grid-cols-1 sm:grid-cols-[140px_1fr] items-start sm:items-center gap-2 sm:gap-4"
        >
          <label class="text-[15px] font-medium text-(--text-2)">
            Пароль:<span class="text-(--danger)">*</span>
          </label>
          <Password
            v-model="localPassword"
            placeholder="Введите пароль"
            maxlength="100"
            toggleMask
            :feedback="false"
            class="neu-password w-full sm:w-80"
            inputClass="neu-input w-full"
            :class="{ 'neu-invalid': errors.password }"
            @blur="handlePasswordBlur"
          />
        </div>

        <div v-if="hasErrors" class="col-span-full mt-2">
          <p class="text-[13px] text-(--danger) font-medium">Заполните обязательные поля.</p>
        </div>
      </div>

      <Button
        icon="pi pi-trash"
        severity="secondary"
        text
        rounded
        class="neu-icon-button shrink-0 self-end sm:self-start"
        aria-label="Удалить запись"
        @click="handleRemove"
      />
    </div>
  </div>
</template>
