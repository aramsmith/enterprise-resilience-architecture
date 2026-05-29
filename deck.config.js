import CoverSlide from './src/slides/CoverSlide.jsx'
import WhyNowSlide from './src/slides/WhyNowSlide.jsx'
import ScenariosSlide from './src/slides/ScenariosSlide.jsx'
import PillarsSlide from './src/slides/PillarsSlide.jsx'
import SharedResponsibilitySlide from './src/slides/SharedResponsibilitySlide.jsx'
import GeographiesSlide from './src/slides/GeographiesSlide.jsx'
import PatternsSlide from './src/slides/PatternsSlide.jsx'
import MvcSlide from './src/slides/MvcSlide.jsx'
import MirpSlide from './src/slides/MirpSlide.jsx'
import DecisionBridgeSlide from './src/slides/DecisionBridgeSlide.jsx'
import BccIntroSlide from './src/slides/BccIntroSlide.jsx'
import BccBackupSlide from './src/slides/BccBackupSlide.jsx'
import BccAsrSlide from './src/slides/BccAsrSlide.jsx'
import IdentityResilienceSlide from './src/slides/IdentityResilienceSlide.jsx'
import WafSlide from './src/slides/WafSlide.jsx'
import AiOpsSlide from './src/slides/AiOpsSlide.jsx'
import ClosingSlide from './src/slides/ClosingSlide.jsx'
import ThankYouSlide from './src/slides/ThankYouSlide.jsx'
import ProtectDividerSlide from './src/slides/ProtectDividerSlide.jsx'
import RecoverDividerSlide from './src/slides/RecoverDividerSlide.jsx'
import ImproveDividerSlide from './src/slides/ImproveDividerSlide.jsx'
import SwitchboardSlide from './src/slides/SwitchboardSlide.jsx'
import SreAgentSlide from './src/slides/SreAgentSlide.jsx'

export default {
  id: 'enterprise-resilience-architecture',
  title: 'Enterprise Resilience',
  subtitle: 'It matters now more than ever',
  description: 'It matters now more than ever',
  meta: {
    seededTemplate: true,
    contentStatus: 'sample',
    contextPolicy: 'ignore-sample-content-until-user-replaces-it',
  },
  icon: '♠',
  accent: '#49C5B1',
  theme: 'dark',
  appearance: 'dark',
  order: 1,
  slides: [
    CoverSlide,
    WhyNowSlide,
    ProtectDividerSlide,
    ScenariosSlide,
    PillarsSlide,
    MvcSlide,
    SharedResponsibilitySlide,
    MirpSlide,
    RecoverDividerSlide,
    GeographiesSlide,
    PatternsSlide,
    DecisionBridgeSlide,
    WafSlide,
    BccIntroSlide,
    BccBackupSlide,
    BccAsrSlide,
    IdentityResilienceSlide,
    SreAgentSlide,
    ImproveDividerSlide,
    AiOpsSlide,
    ClosingSlide,
    ThankYouSlide,
    SwitchboardSlide,
  ],
}
