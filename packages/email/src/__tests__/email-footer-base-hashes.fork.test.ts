/**
 * FeedbackOS: regenerates email-footer-base-hashes.json for this fork's email
 * look. The fork renders every email differently from upstream, so the hashes
 * upstream ships never match. Run after an upstream merge or a template change:
 *
 *   REGEN_EMAIL_HASHES=1 bunx vitest run packages/email/src/__tests__/email-footer-base-hashes.fork.test.ts
 *
 * Skipped in a normal test run.
 */
import { it, vi } from 'vitest'
import { createHash } from 'node:crypto'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
const sendMailMock = vi.fn().mockResolvedValue({ messageId: 'x' })
vi.mock('nodemailer', () => ({ default: { createTransport: () => ({ sendMail: sendMailMock }) } }))
import * as email from '../index'
import { ENGLISH_EMAIL } from '../i18n'
import { EMAIL_PURPOSES, type EmailPurposeTemplate } from '../purposes'
import { previewEmail } from '../preview'
import { emailSample, type EmailSampleContext } from '../samples'
// The same context as email-footer.test.ts.
const ctx: EmailSampleContext = {
  workspaceName: 'Northwind Studio',
  to: 'avery@northwind.test',
  recipientName: 'Avery',
  baseUrl: 'https://northwind.test',
  i18n: ENGLISH_EMAIL,
}
it.skipIf(!process.env.REGEN_EMAIL_HASHES)('writes email-footer-base-hashes.json', async () => {
  email.setEmailPoweredByResolver(async () => true)
  email.setEmailBrandingResolver(async () => ({ wordmarkUrl: null, footerText: '' }))
  const lines: string[] = []
  const hash = (v: string) => createHash('sha256').update(v).digest('hex').slice(0, 16)
  for (const p of EMAIL_PURPOSES) {
    const ts = p.templates as readonly EmailPurposeTemplate[]
    for (let i = 0; i < ts.length; i++) {
      const pr = await previewEmail(() => emailSample(p.id, i)(ctx))
      const key = JSON.stringify(`${p.id}#${i}`)
      lines.push(`  ${key}: [${JSON.stringify(hash(pr.html))}, ${JSON.stringify(hash(pr.text))}]`)
    }
  }
  writeFileSync(
    join(__dirname, 'email-footer-base-hashes.json'),
    '{\n' + lines.join(',\n') + '\n}\n'
  )
})
