<script setup lang="ts">
import Button from 'primevue/button'
import AccountCard from '@/components/accounts/AccountCard.vue'
import { useAccountsStore } from '@/stores/accounts'

const store = useAccountsStore()

const handleAddAccount = () => {
  store.addAccount()
}

const handleRemoveAccount = (id: string) => {
  store.removeAccount(id)
}
</script>

<template>
  <div
    class="flex justify-center min-h-screen max-w-screen py-8 px-4 sm:py-14 sm:px-8 overflow-hidden"
  >
    <div class="flex flex-col gap-6 max-w-[1120px] mx-auto w-full">
      <header
        class="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 justify-between mb-2 sm:mb-6"
      >
        <h1 class="text-2xl sm:text-4xl font-bold text-(--text-1)">Управление учетными записями</h1>
        <Button
          icon="pi pi-plus"
          label="Добавить запись"
          class="neu-button w-full sm:w-auto"
          @click="handleAddAccount"
        />
      </header>

      <div
        class="neu-tip-banner mb-6 sm:mb-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
      >
        <div class="neu-tip-icon">
          <i class="pi pi-info-circle text-xl text-(--accent)"></i>
        </div>
        <p class="text-[15px] text-(--text-2)">
          <strong>Метка:</strong> необязательное поле. Вводите метки через <code>;</code> Максимум
          50 символов.
        </p>
      </div>

      <TransitionGroup name="card-list" tag="div" class="flex flex-col gap-5 relative">
        <div v-if="store.accounts.length === 0" key="empty-state" class="neu-empty-state">
          <i class="pi pi-inbox text-5xl text-(--text-3) mb-4"></i>
          <p class="text-lg text-(--text-2)">Нет учетных записей.</p>
          <p class="text-(--text-3)">Нажмите «Добавить запись» чтобы создать первую.</p>
        </div>

        <AccountCard
          v-for="account in store.accounts"
          :key="account.id"
          :account="account"
          @remove="handleRemoveAccount"
        />
      </TransitionGroup>
    </div>
  </div>
</template>
