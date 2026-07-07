import { Heading } from '@instructure/ui-heading'
import { Text } from '@instructure/ui-text'
import { Card } from './components/Card'
import { ProgressTrack } from './components/ProgressTrack'
import { FooterNav } from './components/FooterNav'
import { LivePreviewPanel } from './components/LivePreviewPanel'
import { Step1Identity } from './components/steps/Step1Identity'
import { Step2Data } from './components/steps/Step2Data'
import { Step3Type } from './components/steps/Step3Type'
import { Step4Monitoring } from './components/steps/Step4Monitoring'
import { Step5Actions } from './components/steps/Step5Actions'
import { Step6Review } from './components/steps/Step6Review'
import { color } from './theme/tokens'
import { buildDefinition } from './export/buildDefinition'
import { submitWidget } from './export/submitWidget'
import { nextLabels, useWidgetBuilder } from './state/useWidgetBuilder'

const stepComponents = [Step1Identity, Step2Data, Step3Type, Step4Monitoring, Step5Actions, Step6Review]

function App() {
  const wb = useWidgetBuilder()
  const StepComponent = stepComponents[wb.state.step - 1]

  const handleNext = () => {
    if (wb.state.step === 6) {
      // Fire-and-forget: submitWidget is a stub until a real destination exists
      // (see src/export/submitWidget.ts). It never throws in the no-endpoint case.
      void submitWidget(buildDefinition(wb.state))
    }
    wb.onNext()
  }

  return (
    <div style={{ minHeight: '960px', width: '100%', background: color.pageBg, padding: '32px 24px' }}>
      <div style={{ maxWidth: '1300px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <Heading level="h1" margin="0">
            NGC widget creation form
          </Heading>
          <Text size="content" color="secondary" as="p">
            Six steps from identity to review.
          </Text>
        </div>

        <ProgressTrack step={wb.state.step} onGoto={wb.goto} />

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
          <div style={{ flex: '1 1 620px', minWidth: '340px' }}>
            <Card>
              <div key={wb.state.step} className="step-panel">
                <StepComponent wb={wb} />
              </div>
              <FooterNav
                showBack={wb.state.step > 1}
                onBack={wb.onBack}
                onNext={handleNext}
                nextLabel={nextLabels[wb.state.step - 1]}
              />
            </Card>
          </div>

          <LivePreviewPanel wb={wb} />
        </div>
      </div>
    </div>
  )
}

export default App
