import { useState } from 'react'
import { Button } from '@instructure/ui-buttons'
import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { Card } from './Card'
import { color } from '../theme/tokens'
import { buildDefinition } from '../export/buildDefinition'
import { buildMarkdown } from '../export/buildMarkdown'
import { copyText, downloadJson } from '../export/fileActions'
import { buildPreviewRows } from '../state/preview'
import type { WidgetBuilder } from '../state/useWidgetBuilder'

export function LivePreviewPanel({ wb }: { wb: WidgetBuilder }) {
  const [copied, setCopied] = useState(false)
  const rows = buildPreviewRows(wb)

  const onDownload = () => downloadJson(wb.state.widgetName || 'ngc-widget', buildDefinition(wb.state))
  const onCopyMd = async () => {
    await copyText(buildMarkdown(buildDefinition(wb.state)))
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div style={{ flex: '0 1 360px', minWidth: '300px', position: 'sticky', top: '32px' }}>
      <Card>
        <Heading level="h3" margin="0 0 medium 0">
          Live preview.
        </Heading>

        {rows.length === 0 ? (
          <Text size="content" color="secondary">
            Start filling out the form to see a preview here.
          </Text>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {rows.map((row) => (
              <div key={row.k}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    color: color.textDatapoint,
                    marginBottom: '3px',
                  }}
                >
                  {row.k}
                </div>
                <div style={{ fontSize: '14px', color: color.textTitle, whiteSpace: 'pre-line' }}>{row.v}</div>
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            gap: '8px',
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: `1px solid ${color.lineDivider}`,
          }}
        >
          <Button color="primary" withBackground={false} display="block" onClick={onDownload}>
            Download JSON
          </Button>
          <Button color="primary" withBackground={false} display="block" onClick={onCopyMd}>
            {copied ? 'Copied!' : 'Copy Markdown'}
          </Button>
        </div>
      </Card>
    </div>
  )
}
