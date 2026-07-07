import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { TextInput } from '@instructure/ui-text-input'
import { TextArea } from '@instructure/ui-text-area'
import { SimpleSelect } from '@instructure/ui-simple-select'
import { Checkbox } from '@instructure/ui-checkbox'
import { categoryOptions, roleOptions } from '../../data/options'
import type { WidgetBuilder } from '../../state/useWidgetBuilder'
import { FieldLabel } from '../shared/FieldLabel'

export function Step1Identity({ wb }: { wb: WidgetBuilder }) {
  const { state: s } = wb

  return (
    <div>
      <Heading level="h2" margin="0 0 x-small 0">
        Create your widget.
      </Heading>
      <Text size="content" color="secondary" as="p">
        Start with the basics: what this widget is called, what it's for, its category, and who it serves.
      </Text>

      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        <TextInput
          renderLabel="Widget name"
          isRequired
          value={s.widgetName}
          onChange={(_e, v) => wb.setWidgetName(v)}
          placeholder="e.g. Student engagement overview"
          messages={s.step1Error ? [{ type: 'error', text: 'Widget name is required before continuing.' }] : []}
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <TextArea
          label={
            <FieldLabel>
              Widget description{' '}
              <Text color="secondary" weight="normal">
                — the goal of this widget
              </Text>
            </FieldLabel>
          }
          value={s.widgetDescription}
          onChange={(e) => wb.setWidgetDescription(e.target.value)}
          placeholder="What decision or action should this widget help someone make?"
          height="6rem"
        />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <SimpleSelect
          renderLabel="Category"
          value={s.category}
          onChange={(_e, data) => wb.setCategory(String(data.value ?? ''))}
        >
          <SimpleSelect.Option id="__placeholder__" value="">
            Select a category
          </SimpleSelect.Option>
          {categoryOptions.map((c) => (
            <SimpleSelect.Option key={c} id={c} value={c}>
              {c}
            </SimpleSelect.Option>
          ))}
        </SimpleSelect>
      </div>

      <div>
        <FieldLabel>Target roles</FieldLabel>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {roleOptions.map((r) => (
            <div key={r} style={{ border: '1px solid #ECEEF0', borderRadius: '8px', padding: '4px 12px' }}>
              <Checkbox label={r} checked={!!s.roles[r]} onChange={() => wb.toggleRole(r)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
