import { Heading, Section, Text } from '@react-email/components'
import { EmailLayout } from './email-layout'
import { BrandEyebrow, BrandLink } from './brand'
import { colors, typography } from './shared-styles'
import { ENGLISH_EMAIL, type EmailLocale } from '../i18n'
import { CSAT_MESSAGES as M, RatingLinks } from './rating-links'
import { WorkspaceFooterText } from './footer-text'

export interface ConversationClosedEmailProps {
  workspaceName: string
  variant: 'closed' | 'auto_closed'
  viewUrl?: string
  csatPrompt?: string
  ratingUrls?: readonly [string, string, string, string, string]
  /** Workspace logo; absent = the branding the send point provides. */
  logoUrl?: string
  i18n?: EmailLocale
}

const muted: React.CSSProperties = {
  color: colors.textMuted,
  fontSize: '14px',
  lineHeight: '22px',
  margin: '0 0 12px',
}

/** FeedbackOS: in the PayGlue mail look, like the conversation reply. */
export function ConversationClosedEmail({
  workspaceName,
  variant,
  viewUrl,
  csatPrompt,
  ratingUrls,
  logoUrl,
  i18n = ENGLISH_EMAIL,
}: ConversationClosedEmailProps) {
  const { t } = i18n
  const intro =
    variant === 'auto_closed' ? t(M.autoClosed) : t(M.closed, { workspace: workspaceName })
  const followUp = t(variant === 'auto_closed' ? M.followUpAutoClosed : M.followUpClosed)

  return (
    <EmailLayout preview={intro} logoUrl={logoUrl} logoAlt={workspaceName} i18n={i18n}>
      <BrandEyebrow>{workspaceName} support</BrandEyebrow>
      <Heading style={typography.h1}>
        {variant === 'auto_closed' ? 'Conversation closed' : 'Conversation resolved'}
      </Heading>
      <Text style={typography.text}>{intro}</Text>
      {ratingUrls ? (
        <>
          <Text style={{ ...typography.text, marginBottom: '8px' }}>
            {csatPrompt || t(M.heading)}
          </Text>
          <Section style={{ margin: '0 0 24px' }}>
            <RatingLinks ratingUrls={ratingUrls} i18n={i18n} />
          </Section>
        </>
      ) : null}
      <WorkspaceFooterText
        style={{ ...muted, marginTop: '16px', marginBottom: '0', textAlign: 'start' }}
      />
      <Text style={muted}>{followUp}</Text>
      {viewUrl ? (
        <Text style={muted}>
          <BrandLink as="a" href={viewUrl} style={{ color: colors.link, textDecoration: 'none' }}>
            {t(M.viewOnline)}
          </BrandLink>
        </Text>
      ) : null}
    </EmailLayout>
  )
}
