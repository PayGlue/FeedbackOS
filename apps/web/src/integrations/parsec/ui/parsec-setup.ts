import type { ProviderSetup } from '@/components/admin/settings/integrations/provider-setup'

/** The not-connected copy of the provider's settings page. */
export const parsecSetup: ProviderSetup = {
  title: {
    id: 'admin.integrationProviders.parsec.setup.title',
    defaultMessage: 'Connect your Parsec instance',
  },
  description: {
    id: 'admin.integrationProviders.parsec.setup.description',
    defaultMessage: 'Connect Parsec to create issues from tickets and carry their status back.',
  },
  summary: {
    id: 'admin.integrationProviders.parsec.setup.summary',
    defaultMessage: 'Create Parsec issues from tickets and carry their status back.',
  },
  steps: [
    {
      id: 'admin.integrationProviders.parsec.setup.step1',
      defaultMessage:
        'Create a personal API key in your Parsec account settings. Issues appear under that account, so a dedicated one reads better.',
    },
    {
      id: 'admin.integrationProviders.parsec.setup.step2',
      defaultMessage: 'Enter the addresses of your instance and paste the key below.',
    },
    {
      id: 'admin.integrationProviders.parsec.setup.step3',
      defaultMessage:
        'Select the project, turn on status sync and map its columns to your ticket statuses.',
    },
  ],
}
