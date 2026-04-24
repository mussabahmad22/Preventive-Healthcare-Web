import { Screen } from '@/components/core'
import { Container } from '@/components/layout/Container'

export const PageShell = ({ children }) => (
  <Screen>
    <Container>{children}</Container>
  </Screen>
)
