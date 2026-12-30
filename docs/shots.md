# Runnable shot catalog

Use the composition ID in Studio or with the native Remotion CLI. All 163 catalog entries were registered and rendered at their proof frame. Proof frames are zero-based. The galleries are rendered stills, not moving previews. The three editorial studies have animated previews on the [project page](../README.md).

![Original Cutweft catalog proof frames](media/catalog/cutweft.jpg)

| Composition | Category | Use | Inspect frame |
| --- | --- | --- | ---: |
| [TypeRegister](../src/EditorialShots.tsx) | typography | Align colored printing plates to reveal a title. | 48 |
| [DeltaLedger](../src/EditorialShots.tsx) | data | Compare before and after latency on a shared scale. | 66 |
| [ClaimTicket](../src/EditorialShots.tsx) | interaction | Move one job from a queue to a worker and confirm the claim. | 68 |
| [PixelatedMatchCut](../src/EffectsGallery.tsx) | transition | The sun stays fixed while the image breaks into blocks. | 45 |
| [AdvancingMaskReveal](../src/EffectsGallery.tsx) | transition | A moving edge uncovers the shot underneath. | 45 |
| [SplitOpen](../src/EffectsGallery.tsx) | transition | Both halves pull away from the same seam. | 45 |
| [StaggeredBands](../src/EffectsGallery.tsx) | transition | Alternating strips slide in, then lock into one image. | 45 |
| [InkMorph](../src/EffectsGallery.tsx) | transition | An irregular ink contour grows into a full-frame reveal. | 45 |
| [FocusShift](../src/EffectsGallery.tsx) | camera | Focus moves from the brass arch to the ceramic disk. | 45 |
| [PassingImages](../src/EffectsGallery.tsx) | camera | Three prints cross the frame at different depths. | 45 |
| [ContactLighting](../src/EffectsGallery.tsx) | light | Light blooms where the puck touches the surface. | 45 |
| [CardStackToFan](../src/CardStackToFan.tsx) | ui | Open a stack into a readable selection of cards. | 108 |
| [CardStackToFanCompact](../src/CardStackToFan.tsx) | ui | Present the same fan with compact spacing. | 108 |

## Adapted motion studies (150)

These are Shotcraft-derived, Cutweft-branded reference implementations with fixed default content; customize the TSX before a production cut. Use the Sc-prefixed ID to find the composition in Studio or generate a plan. Attribution: [Apache-2.0 / pinned upstream revision](third-party.md).

### Opening (10)

![Opening proof frames](media/catalog/opening.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScCraneRiseReveal](../src/shotcraft/opening/crane-rise-reveal/CraneRiseReveal.tsx) | crane rise reveal / Crane Rise Reveal | 165 | 82 |
| [ScDatavizLandscapeOpen](../src/shotcraft/opening/dataviz-landscape-open/DatavizLandscapeOpen.tsx) | dataviz landscape open / Dataviz Landscape Open | 180 | 90 |
| [ScFracture](../src/shotcraft/opening/fracture/Fracture.tsx) | fracture / Fracture | 156 | 78 |
| [ScIconFieldColorize](../src/shotcraft/opening/icon-field-colorize/IconFieldColorize.tsx) | icon field colorize / Icon Field Colorize | 170 | 85 |
| [ScLetterspaceMaterialize](../src/shotcraft/opening/letterspace-materialize/LetterspaceMaterialize.tsx) | letterspace materialize / Letterspace Materialize | 105 | 52 |
| [ScMagicianCardFlourish](../src/shotcraft/opening/magician-card-flourish/MagicianCardFlourish.tsx) | magician card flourish / Magician Card Flourish | 156 | 78 |
| [ScOrbitRingTitleOpen](../src/shotcraft/opening/orbit-ring-title-open/OrbitRingTitleOpen.tsx) | orbit ring title open / Orbit Ring Title Open | 150 | 75 |
| [ScSpotlightHeroCard](../src/shotcraft/opening/spotlight-hero-card/SpotlightHeroCard.tsx) | spotlight hero card / Spotlight Hero Card | 172 | 86 |
| [ScStrokeSegmentBuild](../src/shotcraft/opening/stroke-segment-build/StrokeSegmentBuild.tsx) | stroke segment build / Stroke Segment Build | 165 | 82 |
| [ScTextAsMask](../src/shotcraft/opening/text-as-mask/TextAsMask.tsx) | text as mask / Text As Mask | 165 | 82 |

### Camera (14)

![Camera proof frames](media/catalog/camera.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScBasic3DScene](../src/shotcraft/camera/basic-3d-scene/Basic3DScene.tsx) | basic 3d scene / Basic3DScene | 225 | 112 |
| [ScCrashImpactReal](../src/shotcraft/camera/crash-zoom-punch/CrashImpactReal.tsx) | crash zoom punch / Crash Impact Real | 126 | 63 |
| [ScCrashZoomReal](../src/shotcraft/camera/crash-zoom-punch/CrashZoomReal.tsx) | crash zoom punch / Crash Zoom Real | 132 | 66 |
| [ScCursorFlyover](../src/shotcraft/camera/cursor-flyover/CursorFlyover.tsx) | cursor flyover / Cursor Flyover | 240 | 120 |
| [ScMultiplaneReal](../src/shotcraft/camera/depth-layer-moves/MultiplaneReal.tsx) | depth layer moves / Multiplane Real | 165 | 82 |
| [ScGrazeFaceTour](../src/shotcraft/camera/graze-face-tour/GrazeFaceTour.tsx) | graze face tour / Graze Face Tour | 150 | 75 |
| [ScOverheadTabletopDrop](../src/shotcraft/camera/overhead-camera-moves/OverheadTabletopDrop.tsx) | overhead camera moves / Overhead Tabletop Drop | 140 | 70 |
| [ScTiltReveal](../src/shotcraft/camera/overhead-camera-moves/TiltReveal.tsx) | overhead camera moves / Tilt Reveal | 120 | 60 |
| [ScDroneDiveLanding](../src/shotcraft/camera/space-camera-moves/DroneDiveLanding.tsx) | space camera moves / Drone Dive Landing | 105 | 52 |
| [ScExplodedView](../src/shotcraft/camera/space-camera-moves/ExplodedView.tsx) | space camera moves / Exploded View | 170 | 85 |
| [ScSteepTiltGlide](../src/shotcraft/camera/steep-tilt-glide/SteepTiltGlide.tsx) | steep tilt glide / Steep Tilt Glide | 120 | 60 |
| [ScBulletTimeFreezeOrbit](../src/shotcraft/camera/tension-camera-moves/BulletTimeFreezeOrbit.tsx) | tension camera moves / Bullet Time Freeze Orbit | 170 | 85 |
| [ScPullBackIsolation](../src/shotcraft/camera/tension-camera-moves/PullBackIsolation.tsx) | tension camera moves / Pull Back Isolation | 150 | 75 |
| [ScTerminal3D](../src/shotcraft/camera/terminal-3d/Terminal3D.tsx) | terminal 3d / Terminal3D | 246 | 123 |

### Transition (18)

![Transition proof frames](media/catalog/transition.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScBottomPushStackWipe](../src/shotcraft/transition/bottom-push-stack-wipe/BottomPushStackWipe.tsx) | bottom push stack wipe / Bottom Push Stack Wipe | 170 | 85 |
| [ScCardFlipReveal](../src/shotcraft/transition/card-flip-reveal/CardFlipReveal.tsx) | card flip reveal / Card Flip Reveal | 150 | 75 |
| [ScCardFlockTumble](../src/shotcraft/transition/card-flock-tumble/CardFlockTumble.tsx) | card flock tumble / Card Flock Tumble | 135 | 67 |
| [ScCircleMatchIris](../src/shotcraft/transition/circle-match-iris/CircleMatchIris.tsx) | circle match iris / Circle Match Iris | 165 | 82 |
| [ScGradientTransition](../src/shotcraft/transition/gradient-transition/GradientTransition.tsx) | gradient transition / Gradient Transition | 200 | 100 |
| [ScLineCarryTransition](../src/shotcraft/transition/line-carry-transition/LineCarryTransition.tsx) | line carry transition / Line Carry Transition | 190 | 95 |
| [ScMosaicReframe](../src/shotcraft/transition/mosaic-reframe/MosaicReframe.tsx) | mosaic reframe / Mosaic Reframe | 214 | 107 |
| [ScBarnDoorSplit](../src/shotcraft/transition/page-turn-transitions/BarnDoorSplit.tsx) | page turn transitions / Barn Door Split | 150 | 75 |
| [ScInkBleedReveal](../src/shotcraft/transition/print-texture-transitions/InkBleedReveal.tsx) | print texture transitions / Ink Bleed Reveal | 130 | 65 |
| [ScPortalWipeV2](../src/shotcraft/transition/shot-transitions/PortalWipeV2.tsx) | shot transitions / Portal Wipe V2 | 140 | 70 |
| [ScWhipBrakeReal](../src/shotcraft/transition/shot-transitions/WhipBrakeReal.tsx) | shot transitions / Whip Brake Real | 130 | 65 |
| [ScGlitchDisplace](../src/shotcraft/transition/tear-streak-transitions/GlitchDisplace.tsx) | tear streak transitions / Glitch Displace | 135 | 67 |
| [ScInvisibleCut](../src/shotcraft/transition/transition-hidden-cut/InvisibleCut.tsx) | transition hidden cut / Invisible Cut | 110 | 55 |
| [ScLightLeakBurn](../src/shotcraft/transition/transition-hidden-cut/LightLeakBurn.tsx) | transition hidden cut / Light Leak Burn | 130 | 65 |
| [ScVersusSlam](../src/shotcraft/transition/transition-hidden-cut/VersusSlam.tsx) | transition hidden cut / Versus Slam | 105 | 52 |
| [ScLetterformZoom](../src/shotcraft/transition/transition-travel/LetterformZoom.tsx) | transition travel / Letterform Zoom | 150 | 75 |
| [ScWhiteFlashLogoSimplifyCut](../src/shotcraft/transition/white-flash-logo-simplify-cut/WhiteFlashLogoSimplifyCut.tsx) | white flash logo simplify cut / White Flash Logo Simplify Cut | 120 | 60 |
| [ScBlindsSlice](../src/shotcraft/transition/wipe-transitions/BlindsSlice.tsx) | wipe transitions / Blinds Slice | 132 | 66 |

### Typography (25)

![Typography proof frames](media/catalog/typography.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScBlurSlide](../src/shotcraft/typography/blur-slide/BlurSlide.tsx) | blur slide / Blur Slide | 120 | 60 |
| [ScBraceExpand](../src/shotcraft/typography/brace-expand/BraceExpand.tsx) | brace expand / Brace Expand | 120 | 60 |
| [ScBrandInkOpen](../src/shotcraft/typography/brand-ink-open/BrandInkOpen.tsx) | brand ink open / Brand Ink Open | 104 | 52 |
| [ScCountdownArcScatter](../src/shotcraft/typography/countdown-arc-scatter/CountdownArcScatter.tsx) | countdown arc scatter / Countdown Arc Scatter | 100 | 50 |
| [ScFlyingWords](../src/shotcraft/typography/flying-words/FlyingWords.tsx) | flying words / Flying Words | 180 | 90 |
| [ScGlitchCycle](../src/shotcraft/typography/glitch-cycle/GlitchCycle.tsx) | glitch cycle / Glitch Cycle | 168 | 84 |
| [ScGradientWordSweep](../src/shotcraft/typography/gradient-word-sweep/GradientWordSweep.tsx) | gradient word sweep / Gradient Word Sweep | 105 | 52 |
| [ScLeadWordZoomAssemble](../src/shotcraft/typography/lead-word-zoom-assemble/LeadWordZoomAssemble.tsx) | lead word zoom assemble / Lead Word Zoom Assemble | 84 | 42 |
| [ScMarkerUnderlineTitle](../src/shotcraft/typography/marker-underline-title/MarkerUnderlineTitle.tsx) | marker underline title / Marker Underline Title | 75 | 37 |
| [ScOutlineWordFill](../src/shotcraft/typography/outline-word-fill/OutlineWordFill.tsx) | outline word fill / Outline Word Fill | 90 | 45 |
| [ScPaperTitleCard](../src/shotcraft/typography/paper-title-card/PaperTitleCard.tsx) | paper title card / Paper Title Card | 55 | 27 |
| [ScPillChipSlotCycleHandled](../src/shotcraft/typography/pill-chip-slot-cycle-handled/PillChipSlotCycleHandled.tsx) | pill chip slot cycle handled / Pill Chip Slot Cycle Handled | 150 | 75 |
| [ScPillSlotCycle](../src/shotcraft/typography/pill-slot-cycle/PillSlotCycle.tsx) | pill slot cycle / Pill Slot Cycle | 200 | 100 |
| [ScTextColumnConverge](../src/shotcraft/typography/text-column-converge/TextColumnConverge.tsx) | text column converge / Text Column Converge | 180 | 90 |
| [ScTitleDemoteToLabel](../src/shotcraft/typography/title-demote-to-label/TitleDemoteToLabel.tsx) | title demote to label / Title Demote To Label | 246 | 123 |
| [ScLetterformDriftAssembly](../src/shotcraft/typography/type-assembly-moves/LetterformDriftAssembly.tsx) | type assembly moves / Letterform Drift Assembly | 150 | 75 |
| [ScSplitTextStagger](../src/shotcraft/typography/type-assembly-moves/SplitTextStagger.tsx) | type assembly moves / Split Text Stagger | 130 | 65 |
| [ScTextOnPath](../src/shotcraft/typography/type-assembly-moves/TextOnPath.tsx) | type assembly moves / Text On Path | 160 | 80 |
| [ScLetterDropPhysics](../src/shotcraft/typography/type-entrance-moves/LetterDropPhysics.tsx) | type entrance moves / Letter Drop Physics | 150 | 75 |
| [ScFontWeightPump](../src/shotcraft/typography/type-rhythm-sync/FontWeightPump.tsx) | type rhythm sync / Font Weight Pump | 165 | 82 |
| [ScKaraokeFillSync](../src/shotcraft/typography/type-rhythm-sync/KaraokeFillSync.tsx) | type rhythm sync / Karaoke Fill Sync | 150 | 75 |
| [ScTypewriterErrorRetype](../src/shotcraft/typography/typewriter-moves/TypewriterErrorRetype.tsx) | typewriter moves / Typewriter Error Retype | 160 | 80 |
| [ScVerticalWordRollBlurCycle](../src/shotcraft/typography/vertical-word-roll-blur-cycle/VerticalWordRollBlurCycle.tsx) | vertical word roll blur cycle / Vertical Word Roll Blur Cycle | 150 | 75 |
| [ScWordRelayFilmstrip](../src/shotcraft/typography/word-relay-filmstrip/WordRelayFilmstrip.tsx) | word relay filmstrip / Word Relay Filmstrip | 180 | 90 |
| [ScWordRelayGeometry](../src/shotcraft/typography/word-relay-geometry/WordRelayGeometry.tsx) | word relay geometry / Word Relay Geometry | 180 | 90 |

### Ui Entrance (23)

![Ui-Entrance proof frames](media/catalog/ui-entrance.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScAvatarBracketCarousel](../src/shotcraft/ui-entrance/avatar-bracket-carousel/AvatarBracketCarousel.tsx) | avatar bracket carousel / Avatar Bracket Carousel | 156 | 78 |
| [ScBezierSourceConvergeMerge](../src/shotcraft/ui-entrance/bezier-source-converge-merge/BezierSourceConvergeMerge.tsx) | bezier source converge merge / Bezier Source Converge Merge | 168 | 84 |
| [ScCardStack](../src/shotcraft/ui-entrance/card-stack/CardStack.tsx) | card stack / Card Stack | 150 | 75 |
| [ScCarousel3D](../src/shotcraft/ui-entrance/carousel-3d/Carousel3D.tsx) | carousel 3d / Carousel3D | 168 | 84 |
| [ScClonerDepthEcho](../src/shotcraft/ui-entrance/cloner-depth-echo/ClonerDepthEcho.tsx) | cloner depth echo / Cloner Depth Echo | 138 | 69 |
| [ScDeckDealFlyin](../src/shotcraft/ui-entrance/deck-deal-flyin/DeckDealFlyin.tsx) | deck deal flyin / Deck Deal Flyin | 150 | 75 |
| [ScDocParkLeftPillDeal](../src/shotcraft/ui-entrance/doc-park-left-pill-deal/DocParkLeftPillDeal.tsx) | doc park left pill deal / Doc Park Left Pill Deal | 174 | 87 |
| [ScDocumentTypewriterReveal](../src/shotcraft/ui-entrance/document-typewriter-reveal/DocumentTypewriterReveal.tsx) | document typewriter reveal / Document Typewriter Reveal | 150 | 75 |
| [ScDrawSvgTrace](../src/shotcraft/ui-entrance/draw-svg-trace/DrawSvgTrace.tsx) | draw svg trace / Draw Svg Trace | 132 | 66 |
| [ScContactShadowLift](../src/shotcraft/ui-entrance/element-body-moves/ContactShadowLift.tsx) | element body moves / Contact Shadow Lift | 150 | 75 |
| [ScIntegrationHubMap](../src/shotcraft/ui-entrance/integration-hub-map/IntegrationHubMap.tsx) | integration hub map / Integration Hub Map | 150 | 75 |
| [ScListReveal](../src/shotcraft/ui-entrance/list-reveal/ListReveal.tsx) | list reveal / List Reveal | 120 | 60 |
| [ScListStackPress](../src/shotcraft/ui-entrance/list-stack-press/ListStackPress.tsx) | list stack press / List Stack Press | 88 | 44 |
| [ScNeonFrameForerun](../src/shotcraft/ui-entrance/neon-frame-forerun/NeonFrameForerun.tsx) | neon frame forerun / Neon Frame Forerun | 140 | 70 |
| [ScNeonFrameForerunOrbit](../src/shotcraft/ui-entrance/neon-frame-orbit-drop/NeonFrameForerunOrbit.tsx) | neon frame orbit drop / Neon Frame Forerun Orbit | 140 | 70 |
| [ScPageWaterfallWall](../src/shotcraft/ui-entrance/page-waterfall-wall/PageWaterfallWall.tsx) | page waterfall wall / Page Waterfall Wall | 150 | 75 |
| [ScProductCardProgressiveAssemble](../src/shotcraft/ui-entrance/product-card-progressive-assemble/ProductCardProgressiveAssemble.tsx) | product card progressive assemble / Product Card Progressive Assemble | 172 | 86 |
| [ScRadialWave](../src/shotcraft/ui-entrance/radial-wave/RadialWave.tsx) | radial wave / Radial Wave | 114 | 57 |
| [ScResearchCardStackScroll](../src/shotcraft/ui-entrance/research-card-stack-scroll/ResearchCardStackScroll.tsx) | research card stack scroll / Research Card Stack Scroll | 144 | 72 |
| [ScRowEmbed](../src/shotcraft/ui-entrance/row-embed/RowEmbed.tsx) | row embed / Row Embed | 68 | 34 |
| [ScValueStaggerGradient](../src/shotcraft/ui-entrance/value-stagger-gradient/ValueStaggerGradient.tsx) | value stagger gradient / Value Stagger Gradient | 150 | 75 |
| [ScBentoLightUp](../src/shotcraft/ui-entrance/wall-reveal-moves/BentoLightUp.tsx) | wall reveal moves / Bento Light Up | 150 | 75 |
| [ScWireframeDrawOn](../src/shotcraft/ui-entrance/wall-reveal-moves/WireframeDrawOn.tsx) | wall reveal moves / Wireframe Draw On | 150 | 75 |

### Interaction (13)

![Interaction proof frames](media/catalog/interaction.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScAutolayoutGapDial](../src/shotcraft/interaction/autolayout-gap-dial/AutolayoutGapDial.tsx) | autolayout gap dial / Autolayout Gap Dial | 150 | 75 |
| [ScDiagramCascadeBuild](../src/shotcraft/interaction/canvas-materialize-moves/DiagramCascadeBuild.tsx) | canvas materialize moves / Diagram Cascade Build | 180 | 90 |
| [ScPanelToCanvasMaterialize](../src/shotcraft/interaction/canvas-materialize-moves/PanelToCanvasMaterialize.tsx) | canvas materialize moves / Panel To Canvas Materialize | 150 | 75 |
| [ScChipGridSingleSelectBlackout](../src/shotcraft/interaction/chip-grid-single-select-blackout/ChipGridSingleSelectBlackout.tsx) | chip grid single select blackout / Chip Grid Single Select Blackout | 165 | 82 |
| [ScCursorCastEnsemble](../src/shotcraft/interaction/collab-cursor-moves/CursorCastEnsemble.tsx) | collab cursor moves / Cursor Cast Ensemble | 156 | 78 |
| [ScGlassPillDictationTyping](../src/shotcraft/interaction/glass-pill-dictation-typing/GlassPillDictationTyping.tsx) | glass pill dictation typing / Glass Pill Dictation Typing | 100 | 50 |
| [ScHashtagToPillMaterialize](../src/shotcraft/interaction/hashtag-to-pill-materialize/HashtagToPillMaterialize.tsx) | hashtag to pill materialize / Hashtag To Pill Materialize | 120 | 60 |
| [ScPickerCarouselFeatureCycle](../src/shotcraft/interaction/picker-carousel-feature-cycle/PickerCarouselFeatureCycle.tsx) | picker carousel feature cycle / Picker Carousel Feature Cycle | 108 | 54 |
| [ScSegmentedThumbHero](../src/shotcraft/interaction/segmented-thumb-hero/SegmentedThumbHero.tsx) | segmented thumb hero / Segmented Thumb Hero | 110 | 55 |
| [ScPaletteThemeRipple](../src/shotcraft/interaction/theme-switch-moves/PaletteThemeRipple.tsx) | theme switch moves / Palette Theme Ripple | 156 | 78 |
| [ScThemeSweepToggle](../src/shotcraft/interaction/theme-switch-moves/ThemeSweepToggle.tsx) | theme switch moves / Theme Sweep Toggle | 140 | 70 |
| [ScTypeAndFilter](../src/shotcraft/interaction/type-and-filter/TypeAndFilter.tsx) | type and filter / Type And Filter | 73 | 36 |
| [ScVoiceWaveformLive](../src/shotcraft/interaction/voice-waveform-live/VoiceWaveformLive.tsx) | voice waveform live / Voice Waveform Live | 172 | 86 |

### Data (9)

![Data proof frames](media/catalog/data.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScBeforeAfterSliderScrub](../src/shotcraft/data/before-after-slider-scrub/BeforeAfterSliderScrub.tsx) | before after slider scrub / Before After Slider Scrub | 150 | 75 |
| [ScAxisRescaleShockV2](../src/shotcraft/data/chart-live-moves/AxisRescaleShockV2.tsx) | chart live moves / Axis Rescale Shock V2 | 168 | 84 |
| [ScOscilloscopeStreamV2](../src/shotcraft/data/chart-live-moves/OscilloscopeStreamV2.tsx) | chart live moves / Oscilloscope Stream V2 | 165 | 82 |
| [ScUnitDotSwarmRegroupV2](../src/shotcraft/data/chart-live-moves/UnitDotSwarmRegroupV2.tsx) | chart live moves / Unit Dot Swarm Regroup V2 | 192 | 96 |
| [ScNeedleSweepSelftest](../src/shotcraft/data/gauge-readout-moves/NeedleSweepSelftest.tsx) | gauge readout moves / Needle Sweep Selftest | 140 | 70 |
| [ScTapeScrollFixedPointer](../src/shotcraft/data/gauge-readout-moves/TapeScrollFixedPointer.tsx) | gauge readout moves / Tape Scroll Fixed Pointer | 150 | 75 |
| [ScBrakeReticleLock](../src/shotcraft/data/scroll-brake-moves/BrakeReticleLock.tsx) | scroll brake moves / Brake Reticle Lock | 150 | 75 |
| [ScChangelogScrollBrake](../src/shotcraft/data/scroll-brake-moves/ChangelogScrollBrake.tsx) | scroll brake moves / Changelog Scroll Brake | 150 | 75 |
| [ScTimelineTravel](../src/shotcraft/data/timeline-travel/TimelineTravel.tsx) | timeline travel / Timeline Travel | 160 | 80 |

### Effects (23)

![Effects proof frames](media/catalog/effects.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScAssembleThenTypeFlyin](../src/shotcraft/effects/assemble-then-type-flyin/AssembleThenTypeFlyin.tsx) | assemble then type flyin / Assemble Then Type Flyin | 168 | 84 |
| [ScAuroraBloomBgFlip](../src/shotcraft/effects/aurora-bloom-bg-flip/AuroraBloomBgFlip.tsx) | aurora bloom bg flip / Aurora Bloom Bg Flip | 156 | 78 |
| [ScBrandFrameSnap](../src/shotcraft/effects/brand-frame-snap/BrandFrameSnap.tsx) | brand frame snap / Brand Frame Snap | 140 | 70 |
| [ScReticleLockOn](../src/shotcraft/effects/fui-hud-moves/ReticleLockOn.tsx) | fui hud moves / Reticle Lock On | 90 | 45 |
| [ScFlylineArc](../src/shotcraft/effects/glow-flyline-moves/FlylineArc.tsx) | glow flyline moves / Flyline Arc | 140 | 70 |
| [ScGlowOrbAmbient](../src/shotcraft/effects/glow-flyline-moves/GlowOrbAmbient.tsx) | glow flyline moves / Glow Orb Ambient | 170 | 85 |
| [ScOrbFlylineRelay](../src/shotcraft/effects/glow-flyline-moves/OrbFlylineRelay.tsx) | glow flyline moves / Orb Flyline Relay | 165 | 82 |
| [ScAttentionBounce](../src/shotcraft/effects/icon-performance-moves/AttentionBounce.tsx) | icon performance moves / Attention Bounce | 156 | 78 |
| [ScAnimeImpact](../src/shotcraft/effects/impact-feedback/AnimeImpact.tsx) | impact feedback / Anime Impact | 120 | 60 |
| [ScHitCounter](../src/shotcraft/effects/impact-feedback/HitCounter.tsx) | impact feedback / Hit Counter | 176 | 88 |
| [ScSheenSweepRetry](../src/shotcraft/effects/light-play-moves/SheenSweepRetry.tsx) | light play moves / Sheen Sweep Retry | 150 | 75 |
| [ScSpotlightSweepReveal](../src/shotcraft/effects/light-play-moves/SpotlightSweepReveal.tsx) | light play moves / Spotlight Sweep Reveal | 170 | 85 |
| [ScRadialRipplePhoneChips](../src/shotcraft/effects/radial-ripple-phone-chips/RadialRipplePhoneChips.tsx) | radial ripple phone chips / Radial Ripple Phone Chips | 168 | 84 |
| [ScRisoMisregistrationHit](../src/shotcraft/effects/riso-print-hits/RisoMisregistrationHit.tsx) | riso print hits / Riso Misregistration Hit | 120 | 60 |
| [ScScanBracketSweep](../src/shotcraft/effects/scan-bracket-sweep/ScanBracketSweep.tsx) | scan bracket sweep / Scan Bracket Sweep | 150 | 75 |
| [ScScanlineAnnotateFocus](../src/shotcraft/effects/scanline-annotate-focus/ScanlineAnnotateFocus.tsx) | scanline annotate focus / Scanline Annotate Focus | 150 | 75 |
| [ScScanlineAssembleFlyin](../src/shotcraft/effects/scanline-assemble-flyin/ScanlineAssembleFlyin.tsx) | scanline assemble flyin / Scanline Assemble Flyin | 156 | 78 |
| [ScImpactBurstKit](../src/shotcraft/effects/slam-entrance-moves/ImpactBurstKit.tsx) | slam entrance moves / Impact Burst Kit | 140 | 70 |
| [ScKanadaPerspectiveSnap](../src/shotcraft/effects/slam-entrance-moves/KanadaPerspectiveSnap.tsx) | slam entrance moves / Kanada Perspective Snap | 120 | 60 |
| [ScScoreSlam](../src/shotcraft/effects/slam-entrance-moves/ScoreSlam.tsx) | slam entrance moves / Score Slam | 135 | 67 |
| [ScCornerSpotlightReveal](../src/shotcraft/effects/spotlight-sweep-moves/CornerSpotlightReveal.tsx) | spotlight sweep moves / Corner Spotlight Reveal | 130 | 65 |
| [ScGlowWakeSleepPanel](../src/shotcraft/effects/spotlight-sweep-moves/GlowWakeSleepPanel.tsx) | spotlight sweep moves / Glow Wake Sleep Panel | 140 | 70 |
| [ScSlideSpotlightPan](../src/shotcraft/effects/spotlight-sweep-moves/SlideSpotlightPan.tsx) | spotlight sweep moves / Slide Spotlight Pan | 132 | 66 |

### Rhythm (8)

![Rhythm proof frames](media/catalog/rhythm.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScPaparazziFlash](../src/shotcraft/rhythm/beat-cut-moves/PaparazziFlash.tsx) | beat cut moves / Paparazzi Flash | 140 | 70 |
| [ScBeatStepListThemeCycle](../src/shotcraft/rhythm/beat-step-list-theme-cycle/BeatStepListThemeCycle.tsx) | beat step list theme cycle / Beat Step List Theme Cycle | 140 | 70 |
| [ScComicPanelSplit](../src/shotcraft/rhythm/panel-grid-moves/ComicPanelSplit.tsx) | panel grid moves / Comic Panel Split | 156 | 78 |
| [ScQuadSplitParallelScenes](../src/shotcraft/rhythm/quad-split-parallel-scenes/QuadSplitParallelScenes.tsx) | quad split parallel scenes / Quad Split Parallel Scenes | 90 | 45 |
| [ScJumpCutPunchIn](../src/shotcraft/rhythm/rhythm-interrupt-moves/JumpCutPunchIn.tsx) | rhythm interrupt moves / Jump Cut Punch In | 135 | 67 |
| [ScSakugaTimingShift](../src/shotcraft/rhythm/sakuga-timing-shift/SakugaTimingShift.tsx) | sakuga timing shift / Sakuga Timing Shift | 150 | 75 |
| [ScFreezeAnnotateReal](../src/shotcraft/rhythm/speed-ramp-freeze/FreezeAnnotateReal.tsx) | speed ramp freeze / Freeze Annotate Real | 158 | 79 |
| [ScTrailerBumper](../src/shotcraft/rhythm/trailer-grammar-moves/TrailerBumper.tsx) | trailer grammar moves / Trailer Bumper | 140 | 70 |

### Outro (7)

![Outro proof frames](media/catalog/outro.jpg)

| Composition | Use | Frames | Proof |
| --- | --- | ---: | ---: |
| [ScGrainDissolve](../src/shotcraft/outro/grain-dissolve/GrainDissolve.tsx) | grain dissolve / Grain Dissolve | 60 | 30 |
| [ScLogoShrinkWordmarkLockup](../src/shotcraft/outro/logo-shrink-wordmark-lockup/LogoShrinkWordmarkLockup.tsx) | logo shrink wordmark lockup / Logo Shrink Wordmark Lockup | 132 | 66 |
| [ScNeonTripleMarquee](../src/shotcraft/outro/neon-triple-marquee/NeonTripleMarquee.tsx) | neon triple marquee / Neon Triple Marquee | 150 | 75 |
| [ScOutroGroupPhotoLaunch](../src/shotcraft/outro/outro-group-photo-launch/OutroGroupPhotoLaunch.tsx) | outro group photo launch / Outro Group Photo Launch | 145 | 72 |
| [ScUiStripAwayOutro](../src/shotcraft/outro/ui-strip-away-outro/UiStripAwayOutro.tsx) | ui strip away outro / Ui Strip Away Outro | 144 | 72 |
| [ScIconFlipBloomLogo](../src/shotcraft/outro/ui-to-brand-morph/IconFlipBloomLogo.tsx) | ui to brand morph / Icon Flip Bloom Logo | 130 | 65 |
| [ScInputMorphsIntoLogo](../src/shotcraft/outro/ui-to-brand-morph/InputMorphsIntoLogo.tsx) | ui to brand morph / Input Morphs Into Logo | 168 | 84 |

## Render and verify

Run `npm run proof:catalog` to render the full catalog at each proof frame; a per-ID result report is written to `out/catalog-proofs/report.json`. Pass IDs after `--` to verify a smaller set (reported separately in `report-subset.json`).
