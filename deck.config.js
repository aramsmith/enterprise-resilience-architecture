import CoverV2Slide from './src/slides/CoverV2Slide.jsx'
import CoverSlide from './src/slides/CoverSlide.jsx'
import WhyNowV2Slide from './src/slides/WhyNowV2Slide.jsx'
import WhyNowSlide from './src/slides/WhyNowSlide.jsx'
import NewClockSlide from './src/slides/NewClockSlide.jsx'
import ProtectDividerSlide from './src/slides/ProtectDividerSlide.jsx'
import ScenariosV2Slide from './src/slides/ScenariosV2Slide.jsx'
import ScenariosSlide from './src/slides/ScenariosSlide.jsx'
import PillarsSlide from './src/slides/PillarsSlide.jsx'
import MvcSlide from './src/slides/MvcSlide.jsx'
import DefensiveMinimalismSlide from './src/slides/DefensiveMinimalismSlide.jsx'
import SharedResponsibilitySlide from './src/slides/SharedResponsibilitySlide.jsx'
import MirpV2Slide from './src/slides/MirpV2Slide.jsx'
import MirpSlide from './src/slides/MirpSlide.jsx'
import RespondDividerSlide from './src/slides/RespondDividerSlide.jsx'
import ContainmentTiersSlide from './src/slides/ContainmentTiersSlide.jsx'
import SecureAiSlide from './src/slides/SecureAiSlide.jsx'
import AttackYourselfSlide from './src/slides/AttackYourselfSlide.jsx'
import RecoverDividerSlide from './src/slides/RecoverDividerSlide.jsx'
import GeographiesSlide from './src/slides/GeographiesSlide.jsx'
import PatternsSlide from './src/slides/PatternsSlide.jsx'
import DecisionBridgeSlide from './src/slides/DecisionBridgeSlide.jsx'
import WafV2Slide from './src/slides/WafV2Slide.jsx'
import WafSlide from './src/slides/WafSlide.jsx'
import BccIntroSlide from './src/slides/BccIntroSlide.jsx'
import BccBackupV2Slide from './src/slides/BccBackupV2Slide.jsx'
import BccBackupSlide from './src/slides/BccBackupSlide.jsx'
import BccAsrV2Slide from './src/slides/BccAsrV2Slide.jsx'
import BccAsrSlide from './src/slides/BccAsrSlide.jsx'
import IdentityResilienceV2Slide from './src/slides/IdentityResilienceV2Slide.jsx'
import IdentityResilienceSlide from './src/slides/IdentityResilienceSlide.jsx'
import SreAgentV2Slide from './src/slides/SreAgentV2Slide.jsx'
import SreAgentSlide from './src/slides/SreAgentSlide.jsx'
import ImproveDividerSlide from './src/slides/ImproveDividerSlide.jsx'
import AiOpsV2Slide from './src/slides/AiOpsV2Slide.jsx'
import AiOpsSlide from './src/slides/AiOpsSlide.jsx'
import ClosingV2Slide from './src/slides/ClosingV2Slide.jsx'
import ClosingSlide from './src/slides/ClosingSlide.jsx'
import SourcesSlide from './src/slides/SourcesSlide.jsx'
import ThankYouSlide from './src/slides/ThankYouSlide.jsx'
import SwitchboardSlide from './src/slides/SwitchboardSlide.jsx'

// Slide order. Keep src/lib/slideRegistry.js in the same order: it drives the
// switchboard, the chapter tracker, chapter colours and the default hidden set.
// Each "classic" slide is the pre-2026-12 version (git tag v1-classic) and sits
// right after its refreshed version. Classic slides are hidden by default.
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
    CoverV2Slide,
    CoverSlide, // classic — hidden by default
    WhyNowV2Slide,
    WhyNowSlide, // classic — hidden by default
    NewClockSlide,
    ProtectDividerSlide,
    ScenariosV2Slide,
    ScenariosSlide, // classic — hidden by default
    PillarsSlide,
    MvcSlide,
    DefensiveMinimalismSlide,
    SharedResponsibilitySlide,
    MirpV2Slide,
    MirpSlide, // classic — hidden by default
    RespondDividerSlide,
    ContainmentTiersSlide,
    SecureAiSlide,
    AttackYourselfSlide,
    RecoverDividerSlide,
    GeographiesSlide,
    PatternsSlide,
    DecisionBridgeSlide,
    WafV2Slide,
    WafSlide, // classic — hidden by default
    BccIntroSlide,
    BccBackupV2Slide,
    BccBackupSlide, // classic — hidden by default
    BccAsrV2Slide,
    BccAsrSlide, // classic — hidden by default
    IdentityResilienceV2Slide,
    IdentityResilienceSlide, // classic — hidden by default
    SreAgentV2Slide,
    SreAgentSlide, // classic — hidden by default
    ImproveDividerSlide,
    AiOpsV2Slide,
    AiOpsSlide, // classic — hidden by default
    ClosingV2Slide,
    ClosingSlide, // classic — hidden by default
    SourcesSlide,
    ThankYouSlide,
    SwitchboardSlide,
  ],
}