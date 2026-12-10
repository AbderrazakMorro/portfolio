# Graph Report - src  (2026-12-10)

## Corpus Check
- Corpus is ~10,353 words - fits in a single context window. You may not need a graph.

## Summary
- 108 nodes · 229 edges · 9 communities (7 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- App Shell & Chapters
- Header & Theme System
- Card UI Components
- Activities & Projects Gallery
- Certificates & Modal
- Activities Data & Gallery
- Para University Section

## God Nodes (most connected - your core abstractions)
1. `AppContent()` - 17 edges
2. `Button` - 16 edges
3. `Modal()` - 9 edges
4. `ActivitiesGallery()` - 7 edges
5. `Header()` - 7 edges
6. `ThemeProvider()` - 6 edges
7. `ThemeToggle()` - 6 edges
8. `CertificatesSection()` - 5 edges
9. `LiveDemoModal()` - 5 edges
10. `preloadSequence()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `AppContent()` --calls--> `ActivitiesGallery()`  [EXTRACTED]
  App.tsx → components/ActivitiesGallery.tsx
- `AppContent()` --calls--> `CertificatesSection()`  [EXTRACTED]
  App.tsx → components/CertificatesSection.tsx
- `AppContent()` --calls--> `Header()`  [EXTRACTED]
  App.tsx → components/Header.tsx
- `AppContent()` --calls--> `LiveDemoModal()`  [EXTRACTED]
  App.tsx → components/LiveDemoModal.tsx
- `AppContent()` --calls--> `ChapterIndicator()`  [EXTRACTED]
  App.tsx → components/ChapterIndicator.tsx

## Import Cycles
- 2-file cycle: `App.tsx -> components/ChapterIndicator.tsx -> App.tsx`
- 2-file cycle: `App.tsx -> components/Header.tsx -> App.tsx`

## Communities (9 total, 2 thin omitted)

### Community 0 - "App Shell & Chapters"
Cohesion: 0.14
Nodes (19): App(), AppContent(), ARCHITECTURE_LAYERS, CHAPTER_GLOBS, DeveloperChapter(), GraduateChapter(), IntroChapter(), loadImage() (+11 more)

### Community 1 - "Header & Theme System"
Cohesion: 0.14
Nodes (13): ChapterConfig, CHAPTERS, SITE_CONFIG, ChapterIndicatorProps, Header(), HeaderProps, ButtonProps, defaultContext (+5 more)

### Community 2 - "Card UI Components"
Cohesion: 0.20
Nodes (13): Card, CardContent, CardContentProps, CardDescription, CardDescriptionProps, CardFooter, CardFooterProps, CardHeader (+5 more)

### Community 3 - "Activities & Projects Gallery"
Cohesion: 0.22
Nodes (9): ActivitiesGallery(), CertificatesSection(), LiveDemoModal(), LiveDemoModalProps, Button, Modal(), ArchitectureLayer, ProjectItem (+1 more)

### Community 4 - "Certificates & Modal"
Cohesion: 0.21
Nodes (7): CertificatesSectionProps, maxWidthClasses, ModalContent(), ModalContentProps, ModalProps, CertificateItem, CERTIFICATES

### Community 5 - "Activities Data & Gallery"
Cohesion: 0.36
Nodes (5): ActivitiesGalleryProps, CATEGORIES, ACTIVITIES, ActivityCategory, ActivityItem

### Community 6 - "Para University Section"
Cohesion: 0.38
Nodes (5): PARA_CATEGORIES, ParaUniversitySectionProps, PARA_FORMATIONS, ParaCategory, ParaFormationItem

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Button` connect `Activities & Projects Gallery` to `App Shell & Chapters`, `Header & Theme System`, `Card UI Components`, `Certificates & Modal`, `Activities Data & Gallery`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `App Shell & Chapters` be split into smaller, more focused modules?**
  _Cohesion score 0.14492753623188406 - nodes in this community are weakly interconnected._
- **Why does `ThemeProvider()` connect `App Shell & Chapters` to `Header & Theme System`, `Card UI Components`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `Header & Theme System` be split into smaller, more focused modules?**
  _Cohesion score 0.13852813852813853 - nodes in this community are weakly interconnected._
- **Why does `Header()` connect `Header & Theme System` to `App Shell & Chapters`, `Activities & Projects Gallery`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._