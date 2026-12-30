import type {ComponentType} from 'react';
import {CraneRiseReveal} from './opening/crane-rise-reveal/CraneRiseReveal';
import {DatavizLandscapeOpen} from './opening/dataviz-landscape-open/DatavizLandscapeOpen';
import {Fracture} from './opening/fracture/Fracture';
import {IconFieldColorize} from './opening/icon-field-colorize/IconFieldColorize';
import {LetterspaceMaterialize} from './opening/letterspace-materialize/LetterspaceMaterialize';
import {MagicianCardFlourish} from './opening/magician-card-flourish/MagicianCardFlourish';
import {OrbitRingTitleOpen} from './opening/orbit-ring-title-open/OrbitRingTitleOpen';
import {SpotlightHeroCard} from './opening/spotlight-hero-card/SpotlightHeroCard';
import {StrokeSegmentBuild} from './opening/stroke-segment-build/StrokeSegmentBuild';
import {TextAsMask} from './opening/text-as-mask/TextAsMask';
import {Basic3DScene} from './camera/basic-3d-scene/Basic3DScene';
import {CrashImpactReal} from './camera/crash-zoom-punch/CrashImpactReal';
import {CrashZoomReal} from './camera/crash-zoom-punch/CrashZoomReal';
import {CursorFlyover} from './camera/cursor-flyover/CursorFlyover';
import {MultiplaneReal} from './camera/depth-layer-moves/MultiplaneReal';
import {GrazeFaceTour} from './camera/graze-face-tour/GrazeFaceTour';
import {OverheadTabletopDrop} from './camera/overhead-camera-moves/OverheadTabletopDrop';
import {TiltReveal} from './camera/overhead-camera-moves/TiltReveal';
import {DroneDiveLanding} from './camera/space-camera-moves/DroneDiveLanding';
import {ExplodedView} from './camera/space-camera-moves/ExplodedView';
import {SteepTiltGlide} from './camera/steep-tilt-glide/SteepTiltGlide';
import {BulletTimeFreezeOrbit} from './camera/tension-camera-moves/BulletTimeFreezeOrbit';
import {PullBackIsolation} from './camera/tension-camera-moves/PullBackIsolation';
import {Terminal3D} from './camera/terminal-3d/Terminal3D';
import {BottomPushStackWipe} from './transition/bottom-push-stack-wipe/BottomPushStackWipe';
import {CardFlipReveal} from './transition/card-flip-reveal/CardFlipReveal';
import {CardFlockTumble} from './transition/card-flock-tumble/CardFlockTumble';
import {CircleMatchIris} from './transition/circle-match-iris/CircleMatchIris';
import {GradientTransition} from './transition/gradient-transition/GradientTransition';
import {LineCarryTransition} from './transition/line-carry-transition/LineCarryTransition';
import {MosaicReframe} from './transition/mosaic-reframe/MosaicReframe';
import {BarnDoorSplit} from './transition/page-turn-transitions/BarnDoorSplit';
import {InkBleedReveal} from './transition/print-texture-transitions/InkBleedReveal';
import {PortalWipeV2} from './transition/shot-transitions/PortalWipeV2';
import {WhipBrakeReal} from './transition/shot-transitions/WhipBrakeReal';
import {GlitchDisplace} from './transition/tear-streak-transitions/GlitchDisplace';
import {InvisibleCut} from './transition/transition-hidden-cut/InvisibleCut';
import {LightLeakBurn} from './transition/transition-hidden-cut/LightLeakBurn';
import {VersusSlam} from './transition/transition-hidden-cut/VersusSlam';
import {LetterformZoom} from './transition/transition-travel/LetterformZoom';
import {WhiteFlashLogoSimplifyCut} from './transition/white-flash-logo-simplify-cut/WhiteFlashLogoSimplifyCut';
import {BlindsSlice} from './transition/wipe-transitions/BlindsSlice';
import {BlurSlide} from './typography/blur-slide/BlurSlide';
import {BraceExpand} from './typography/brace-expand/BraceExpand';
import {BrandInkOpen} from './typography/brand-ink-open/BrandInkOpen';
import {CountdownArcScatter} from './typography/countdown-arc-scatter/CountdownArcScatter';
import {FlyingWords} from './typography/flying-words/FlyingWords';
import {GlitchCycle} from './typography/glitch-cycle/GlitchCycle';
import {GradientWordSweep} from './typography/gradient-word-sweep/GradientWordSweep';
import {LeadWordZoomAssemble} from './typography/lead-word-zoom-assemble/LeadWordZoomAssemble';
import {MarkerUnderlineTitle} from './typography/marker-underline-title/MarkerUnderlineTitle';
import {OutlineWordFill} from './typography/outline-word-fill/OutlineWordFill';
import {PaperTitleCard} from './typography/paper-title-card/PaperTitleCard';
import {PillChipSlotCycleHandled} from './typography/pill-chip-slot-cycle-handled/PillChipSlotCycleHandled';
import {PillSlotCycle} from './typography/pill-slot-cycle/PillSlotCycle';
import {TextColumnConverge} from './typography/text-column-converge/TextColumnConverge';
import {TitleDemoteToLabel} from './typography/title-demote-to-label/TitleDemoteToLabel';
import {LetterformDriftAssembly} from './typography/type-assembly-moves/LetterformDriftAssembly';
import {SplitTextStagger} from './typography/type-assembly-moves/SplitTextStagger';
import {TextOnPath} from './typography/type-assembly-moves/TextOnPath';
import {LetterDropPhysics} from './typography/type-entrance-moves/LetterDropPhysics';
import {FontWeightPump} from './typography/type-rhythm-sync/FontWeightPump';
import {KaraokeFillSync} from './typography/type-rhythm-sync/KaraokeFillSync';
import {TypewriterErrorRetype} from './typography/typewriter-moves/TypewriterErrorRetype';
import {VerticalWordRollBlurCycle} from './typography/vertical-word-roll-blur-cycle/VerticalWordRollBlurCycle';
import {WordRelayFilmstrip} from './typography/word-relay-filmstrip/WordRelayFilmstrip';
import {WordRelayGeometry} from './typography/word-relay-geometry/WordRelayGeometry';
import {AvatarBracketCarousel} from './ui-entrance/avatar-bracket-carousel/AvatarBracketCarousel';
import {BezierSourceConvergeMerge} from './ui-entrance/bezier-source-converge-merge/BezierSourceConvergeMerge';
import {CardStack} from './ui-entrance/card-stack/CardStack';
import {Carousel3D} from './ui-entrance/carousel-3d/Carousel3D';
import {ClonerDepthEcho} from './ui-entrance/cloner-depth-echo/ClonerDepthEcho';
import {DeckDealFlyin} from './ui-entrance/deck-deal-flyin/DeckDealFlyin';
import {DocParkLeftPillDeal} from './ui-entrance/doc-park-left-pill-deal/DocParkLeftPillDeal';
import {DocumentTypewriterReveal} from './ui-entrance/document-typewriter-reveal/DocumentTypewriterReveal';
import {DrawSvgTrace} from './ui-entrance/draw-svg-trace/DrawSvgTrace';
import {ContactShadowLift} from './ui-entrance/element-body-moves/ContactShadowLift';
import {IntegrationHubMap} from './ui-entrance/integration-hub-map/IntegrationHubMap';
import {ListReveal} from './ui-entrance/list-reveal/ListReveal';
import {ListStackPress} from './ui-entrance/list-stack-press/ListStackPress';
import {NeonFrameForerun} from './ui-entrance/neon-frame-forerun/NeonFrameForerun';
import {NeonFrameForerunOrbit} from './ui-entrance/neon-frame-orbit-drop/NeonFrameForerunOrbit';
import {PageWaterfallWall} from './ui-entrance/page-waterfall-wall/PageWaterfallWall';
import {ProductCardProgressiveAssemble} from './ui-entrance/product-card-progressive-assemble/ProductCardProgressiveAssemble';
import {RadialWave} from './ui-entrance/radial-wave/RadialWave';
import {ResearchCardStackScroll} from './ui-entrance/research-card-stack-scroll/ResearchCardStackScroll';
import {RowEmbed} from './ui-entrance/row-embed/RowEmbed';
import {ValueStaggerGradient} from './ui-entrance/value-stagger-gradient/ValueStaggerGradient';
import {BentoLightUp} from './ui-entrance/wall-reveal-moves/BentoLightUp';
import {WireframeDrawOn} from './ui-entrance/wall-reveal-moves/WireframeDrawOn';
import {AutolayoutGapDial} from './interaction/autolayout-gap-dial/AutolayoutGapDial';
import {DiagramCascadeBuild} from './interaction/canvas-materialize-moves/DiagramCascadeBuild';
import {PanelToCanvasMaterialize} from './interaction/canvas-materialize-moves/PanelToCanvasMaterialize';
import {ChipGridSingleSelectBlackout} from './interaction/chip-grid-single-select-blackout/ChipGridSingleSelectBlackout';
import {CursorCastEnsemble} from './interaction/collab-cursor-moves/CursorCastEnsemble';
import {GlassPillDictationTyping} from './interaction/glass-pill-dictation-typing/GlassPillDictationTyping';
import {HashtagToPillMaterialize} from './interaction/hashtag-to-pill-materialize/HashtagToPillMaterialize';
import {PickerCarouselFeatureCycle} from './interaction/picker-carousel-feature-cycle/PickerCarouselFeatureCycle';
import {SegmentedThumbHero} from './interaction/segmented-thumb-hero/SegmentedThumbHero';
import {PaletteThemeRipple} from './interaction/theme-switch-moves/PaletteThemeRipple';
import {ThemeSweepToggle} from './interaction/theme-switch-moves/ThemeSweepToggle';
import {TypeAndFilter} from './interaction/type-and-filter/TypeAndFilter';
import {VoiceWaveformLive} from './interaction/voice-waveform-live/VoiceWaveformLive';
import {BeforeAfterSliderScrub} from './data/before-after-slider-scrub/BeforeAfterSliderScrub';
import {AxisRescaleShockV2} from './data/chart-live-moves/AxisRescaleShockV2';
import {OscilloscopeStreamV2} from './data/chart-live-moves/OscilloscopeStreamV2';
import {UnitDotSwarmRegroupV2} from './data/chart-live-moves/UnitDotSwarmRegroupV2';
import {NeedleSweepSelftest} from './data/gauge-readout-moves/NeedleSweepSelftest';
import {TapeScrollFixedPointer} from './data/gauge-readout-moves/TapeScrollFixedPointer';
import {BrakeReticleLock} from './data/scroll-brake-moves/BrakeReticleLock';
import {ChangelogScrollBrake} from './data/scroll-brake-moves/ChangelogScrollBrake';
import {TimelineTravel} from './data/timeline-travel/TimelineTravel';
import {AssembleThenTypeFlyin} from './effects/assemble-then-type-flyin/AssembleThenTypeFlyin';
import {AuroraBloomBgFlip} from './effects/aurora-bloom-bg-flip/AuroraBloomBgFlip';
import {BrandFrameSnap} from './effects/brand-frame-snap/BrandFrameSnap';
import {ReticleLockOn} from './effects/fui-hud-moves/ReticleLockOn';
import {FlylineArc} from './effects/glow-flyline-moves/FlylineArc';
import {GlowOrbAmbient} from './effects/glow-flyline-moves/GlowOrbAmbient';
import {OrbFlylineRelay} from './effects/glow-flyline-moves/OrbFlylineRelay';
import {AttentionBounce} from './effects/icon-performance-moves/AttentionBounce';
import {AnimeImpact} from './effects/impact-feedback/AnimeImpact';
import {HitCounter} from './effects/impact-feedback/HitCounter';
import {SheenSweepRetry} from './effects/light-play-moves/SheenSweepRetry';
import {SpotlightSweepReveal} from './effects/light-play-moves/SpotlightSweepReveal';
import {RadialRipplePhoneChips} from './effects/radial-ripple-phone-chips/RadialRipplePhoneChips';
import {RisoMisregistrationHit} from './effects/riso-print-hits/RisoMisregistrationHit';
import {ScanBracketSweep} from './effects/scan-bracket-sweep/ScanBracketSweep';
import {ScanlineAnnotateFocus} from './effects/scanline-annotate-focus/ScanlineAnnotateFocus';
import {ScanlineAssembleFlyin} from './effects/scanline-assemble-flyin/ScanlineAssembleFlyin';
import {ImpactBurstKit} from './effects/slam-entrance-moves/ImpactBurstKit';
import {KanadaPerspectiveSnap} from './effects/slam-entrance-moves/KanadaPerspectiveSnap';
import {ScoreSlam} from './effects/slam-entrance-moves/ScoreSlam';
import {CornerSpotlightReveal} from './effects/spotlight-sweep-moves/CornerSpotlightReveal';
import {GlowWakeSleepPanel} from './effects/spotlight-sweep-moves/GlowWakeSleepPanel';
import {SlideSpotlightPan} from './effects/spotlight-sweep-moves/SlideSpotlightPan';
import {PaparazziFlash} from './rhythm/beat-cut-moves/PaparazziFlash';
import {BeatStepListThemeCycle} from './rhythm/beat-step-list-theme-cycle/BeatStepListThemeCycle';
import {ComicPanelSplit} from './rhythm/panel-grid-moves/ComicPanelSplit';
import {QuadSplitParallelScenes} from './rhythm/quad-split-parallel-scenes/QuadSplitParallelScenes';
import {JumpCutPunchIn} from './rhythm/rhythm-interrupt-moves/JumpCutPunchIn';
import {SakugaTimingShift} from './rhythm/sakuga-timing-shift/SakugaTimingShift';
import {FreezeAnnotateReal} from './rhythm/speed-ramp-freeze/FreezeAnnotateReal';
import {TrailerBumper} from './rhythm/trailer-grammar-moves/TrailerBumper';
import {GrainDissolve} from './outro/grain-dissolve/GrainDissolve';
import {LogoShrinkWordmarkLockup} from './outro/logo-shrink-wordmark-lockup/LogoShrinkWordmarkLockup';
import {NeonTripleMarquee} from './outro/neon-triple-marquee/NeonTripleMarquee';
import {OutroGroupPhotoLaunch} from './outro/outro-group-photo-launch/OutroGroupPhotoLaunch';
import {UiStripAwayOutro} from './outro/ui-strip-away-outro/UiStripAwayOutro';
import {IconFlipBloomLogo} from './outro/ui-to-brand-morph/IconFlipBloomLogo';
import {InputMorphsIntoLogo} from './outro/ui-to-brand-morph/InputMorphsIntoLogo';

export const shotcraft: Readonly<Record<string, ComponentType>> = {
  ScCraneRiseReveal: CraneRiseReveal,
  ScDatavizLandscapeOpen: DatavizLandscapeOpen,
  ScFracture: Fracture,
  ScIconFieldColorize: IconFieldColorize,
  ScLetterspaceMaterialize: LetterspaceMaterialize,
  ScMagicianCardFlourish: MagicianCardFlourish,
  ScOrbitRingTitleOpen: OrbitRingTitleOpen,
  ScSpotlightHeroCard: SpotlightHeroCard,
  ScStrokeSegmentBuild: StrokeSegmentBuild,
  ScTextAsMask: TextAsMask,
  ScBasic3DScene: Basic3DScene,
  ScCrashImpactReal: CrashImpactReal,
  ScCrashZoomReal: CrashZoomReal,
  ScCursorFlyover: CursorFlyover,
  ScMultiplaneReal: MultiplaneReal,
  ScGrazeFaceTour: GrazeFaceTour,
  ScOverheadTabletopDrop: OverheadTabletopDrop,
  ScTiltReveal: TiltReveal,
  ScDroneDiveLanding: DroneDiveLanding,
  ScExplodedView: ExplodedView,
  ScSteepTiltGlide: SteepTiltGlide,
  ScBulletTimeFreezeOrbit: BulletTimeFreezeOrbit,
  ScPullBackIsolation: PullBackIsolation,
  ScTerminal3D: Terminal3D,
  ScBottomPushStackWipe: BottomPushStackWipe,
  ScCardFlipReveal: CardFlipReveal,
  ScCardFlockTumble: CardFlockTumble,
  ScCircleMatchIris: CircleMatchIris,
  ScGradientTransition: GradientTransition,
  ScLineCarryTransition: LineCarryTransition,
  ScMosaicReframe: MosaicReframe,
  ScBarnDoorSplit: BarnDoorSplit,
  ScInkBleedReveal: InkBleedReveal,
  ScPortalWipeV2: PortalWipeV2,
  ScWhipBrakeReal: WhipBrakeReal,
  ScGlitchDisplace: GlitchDisplace,
  ScInvisibleCut: InvisibleCut,
  ScLightLeakBurn: LightLeakBurn,
  ScVersusSlam: VersusSlam,
  ScLetterformZoom: LetterformZoom,
  ScWhiteFlashLogoSimplifyCut: WhiteFlashLogoSimplifyCut,
  ScBlindsSlice: BlindsSlice,
  ScBlurSlide: BlurSlide,
  ScBraceExpand: BraceExpand,
  ScBrandInkOpen: BrandInkOpen,
  ScCountdownArcScatter: CountdownArcScatter,
  ScFlyingWords: FlyingWords,
  ScGlitchCycle: GlitchCycle,
  ScGradientWordSweep: GradientWordSweep,
  ScLeadWordZoomAssemble: LeadWordZoomAssemble,
  ScMarkerUnderlineTitle: MarkerUnderlineTitle,
  ScOutlineWordFill: OutlineWordFill,
  ScPaperTitleCard: PaperTitleCard,
  ScPillChipSlotCycleHandled: PillChipSlotCycleHandled,
  ScPillSlotCycle: PillSlotCycle,
  ScTextColumnConverge: TextColumnConverge,
  ScTitleDemoteToLabel: TitleDemoteToLabel,
  ScLetterformDriftAssembly: LetterformDriftAssembly,
  ScSplitTextStagger: SplitTextStagger,
  ScTextOnPath: TextOnPath,
  ScLetterDropPhysics: LetterDropPhysics,
  ScFontWeightPump: FontWeightPump,
  ScKaraokeFillSync: KaraokeFillSync,
  ScTypewriterErrorRetype: TypewriterErrorRetype,
  ScVerticalWordRollBlurCycle: VerticalWordRollBlurCycle,
  ScWordRelayFilmstrip: WordRelayFilmstrip,
  ScWordRelayGeometry: WordRelayGeometry,
  ScAvatarBracketCarousel: AvatarBracketCarousel,
  ScBezierSourceConvergeMerge: BezierSourceConvergeMerge,
  ScCardStack: CardStack,
  ScCarousel3D: Carousel3D,
  ScClonerDepthEcho: ClonerDepthEcho,
  ScDeckDealFlyin: DeckDealFlyin,
  ScDocParkLeftPillDeal: DocParkLeftPillDeal,
  ScDocumentTypewriterReveal: DocumentTypewriterReveal,
  ScDrawSvgTrace: DrawSvgTrace,
  ScContactShadowLift: ContactShadowLift,
  ScIntegrationHubMap: IntegrationHubMap,
  ScListReveal: ListReveal,
  ScListStackPress: ListStackPress,
  ScNeonFrameForerun: NeonFrameForerun,
  ScNeonFrameForerunOrbit: NeonFrameForerunOrbit,
  ScPageWaterfallWall: PageWaterfallWall,
  ScProductCardProgressiveAssemble: ProductCardProgressiveAssemble,
  ScRadialWave: RadialWave,
  ScResearchCardStackScroll: ResearchCardStackScroll,
  ScRowEmbed: RowEmbed,
  ScValueStaggerGradient: ValueStaggerGradient,
  ScBentoLightUp: BentoLightUp,
  ScWireframeDrawOn: WireframeDrawOn,
  ScAutolayoutGapDial: AutolayoutGapDial,
  ScDiagramCascadeBuild: DiagramCascadeBuild,
  ScPanelToCanvasMaterialize: PanelToCanvasMaterialize,
  ScChipGridSingleSelectBlackout: ChipGridSingleSelectBlackout,
  ScCursorCastEnsemble: CursorCastEnsemble,
  ScGlassPillDictationTyping: GlassPillDictationTyping,
  ScHashtagToPillMaterialize: HashtagToPillMaterialize,
  ScPickerCarouselFeatureCycle: PickerCarouselFeatureCycle,
  ScSegmentedThumbHero: SegmentedThumbHero,
  ScPaletteThemeRipple: PaletteThemeRipple,
  ScThemeSweepToggle: ThemeSweepToggle,
  ScTypeAndFilter: TypeAndFilter,
  ScVoiceWaveformLive: VoiceWaveformLive,
  ScBeforeAfterSliderScrub: BeforeAfterSliderScrub,
  ScAxisRescaleShockV2: AxisRescaleShockV2,
  ScOscilloscopeStreamV2: OscilloscopeStreamV2,
  ScUnitDotSwarmRegroupV2: UnitDotSwarmRegroupV2,
  ScNeedleSweepSelftest: NeedleSweepSelftest,
  ScTapeScrollFixedPointer: TapeScrollFixedPointer,
  ScBrakeReticleLock: BrakeReticleLock,
  ScChangelogScrollBrake: ChangelogScrollBrake,
  ScTimelineTravel: TimelineTravel,
  ScAssembleThenTypeFlyin: AssembleThenTypeFlyin,
  ScAuroraBloomBgFlip: AuroraBloomBgFlip,
  ScBrandFrameSnap: BrandFrameSnap,
  ScReticleLockOn: ReticleLockOn,
  ScFlylineArc: FlylineArc,
  ScGlowOrbAmbient: GlowOrbAmbient,
  ScOrbFlylineRelay: OrbFlylineRelay,
  ScAttentionBounce: AttentionBounce,
  ScAnimeImpact: AnimeImpact,
  ScHitCounter: HitCounter,
  ScSheenSweepRetry: SheenSweepRetry,
  ScSpotlightSweepReveal: SpotlightSweepReveal,
  ScRadialRipplePhoneChips: RadialRipplePhoneChips,
  ScRisoMisregistrationHit: RisoMisregistrationHit,
  ScScanBracketSweep: ScanBracketSweep,
  ScScanlineAnnotateFocus: ScanlineAnnotateFocus,
  ScScanlineAssembleFlyin: ScanlineAssembleFlyin,
  ScImpactBurstKit: ImpactBurstKit,
  ScKanadaPerspectiveSnap: KanadaPerspectiveSnap,
  ScScoreSlam: ScoreSlam,
  ScCornerSpotlightReveal: CornerSpotlightReveal,
  ScGlowWakeSleepPanel: GlowWakeSleepPanel,
  ScSlideSpotlightPan: SlideSpotlightPan,
  ScPaparazziFlash: PaparazziFlash,
  ScBeatStepListThemeCycle: BeatStepListThemeCycle,
  ScComicPanelSplit: ComicPanelSplit,
  ScQuadSplitParallelScenes: QuadSplitParallelScenes,
  ScJumpCutPunchIn: JumpCutPunchIn,
  ScSakugaTimingShift: SakugaTimingShift,
  ScFreezeAnnotateReal: FreezeAnnotateReal,
  ScTrailerBumper: TrailerBumper,
  ScGrainDissolve: GrainDissolve,
  ScLogoShrinkWordmarkLockup: LogoShrinkWordmarkLockup,
  ScNeonTripleMarquee: NeonTripleMarquee,
  ScOutroGroupPhotoLaunch: OutroGroupPhotoLaunch,
  ScUiStripAwayOutro: UiStripAwayOutro,
  ScIconFlipBloomLogo: IconFlipBloomLogo,
  ScInputMorphsIntoLogo: InputMorphsIntoLogo,
};
