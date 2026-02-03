export const NeumorphismPT = {
  select: {
    root: {
      class: 'neu-select',
    },
    label: {
      class: 'neu-select-label',
    },
    dropdown: {
      class: 'neu-select-dropdown',
    },
    overlay: {
      class: 'neu-select-overlay',
    },
    list: {
      class: 'neu-select-list',
    },
    option: ({ context }: any) => ({
      class: [
        'neu-select-option',
        {
          'neu-select-option-selected': context.selected,
          'neu-select-option-focus': context.focused,
        },
      ],
    }),
    transition: {
      enterActiveClass: 'neu-fade-enter-active',
      leaveActiveClass: 'neu-fade-leave-active',
      enterFromClass: 'neu-fade-enter-from',
      leaveToClass: 'neu-fade-leave-to',
    },
  },
  password: {
    root: {
      class: 'neu-password',
    },
    input: {
      root: {
        class: 'neu-input w-full',
      },
    },
    showIcon: {
      class: 'neu-password-icon',
    },
    hideIcon: {
      class: 'neu-password-icon',
    },
  },
  inputText: {
    root: {
      class: 'neu-input',
    },
  },
}
