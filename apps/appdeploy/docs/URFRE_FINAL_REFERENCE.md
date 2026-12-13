# URFRE — أور الفرنسية | Final project reference

## Project identity
- Name: URFRE — أور الفرنسية
- Current app ID: ur-french-test-preview-tdx9ma
- Current live preview: https://ur-french-test-preview-tdx9ma.v2.appdeploy.ai/
- Architecture: React + Vite, AppDeploy backend/auth integration
- This existing app is the canonical project; preserve its app ID and routes.

## Product vision
An Arabic-supported French learning platform from Pré-A1 through C1, combining structured lessons, vocabulary, grammar, listening, speaking, writing, practice, games, progress, AI teacher, and DELF preparation.

## UX principles
1. Arabic explanations are clear, instructional and contextual; French content is shown LTR.
2. Keep primary action visible; simplify navigation hierarchy; don't hide A1.2.
3. A course unit uses an objective, vocabulary in context, explicit grammar, functional phrases, original dialogue, listening, quiz, speaking, writing and progress.
4. Accessible contrast, focus states, touch targets and responsive layouts.
5. Show data/privacy limits honestly: browser speech is local; microphone recordings are not uploaded unless the feature explicitly says otherwise.
6. Respect copyrighted textbooks/audio; use original or licensed recordings only.

## Implemented current features
- Main navigation, home dashboard, lessons and course library
- Grammar hub, vocabulary library, podcast hub
- Flashcards, games, pronunciation lab
- Placement and DELF exam practice
- Teacher panel and AI teacher entry
- Progress dashboard and personalized path
- Dedicated A1.2 course with 12 units, vocabulary, bilingual examples, grammar, dialogues, podcast scripts, quizzes, writing and speaking prompts, local completion state

## A1.2 course specification
- Internal pedagogical progression (not an official standalone CEFR band); consolidation of A1 and bridge to A2.
- 12 units, 20 target words each, 240 target vocabulary items total.
- Each unit: objective, vocabulary, Arabic grammar explanations, functional expressions, dialogue, original podcast script and Arabic translation, 3 comprehension questions, speaking prompt and writing prompt.
- Practice uses browser speech synthesis; French voice availability and quality vary by device. No professionally recorded audio tracks are bundled yet.
- Completion state currently stored in browser local storage, not cross-device sync.

## Dashboard refresh (implemented)
- Premium navy/blue with restrained French red accent
- More readable Arabic/French typography and improved card hierarchy
- Higher contrast and focus-visible controls
- Responsive layout improvements for tablet and phone
- A direct home shortcut to A1.2
- Legacy routes and content retained

## Known improvement backlog
### Priority 1
- Create original audio tracks for each A1.2 podcast and vocabulary/dialogue, with slow and natural versions, then upload/bind assets.
- Upgrade A1.2 progress to authenticated cross-device persistence.
- Add spaced-repetition scheduling and a review queue.
- Validate teacher/AI availability and graceful retry/fallback.
- Run automated visual and interaction checks at desktop and mobile widths.
### Priority 2
- Speaking feedback based on audio transcription and pronunciation rubric
- Writing rubric with CEFR-aligned feedback
- Teacher assignments and class dashboards
- Course authoring/admin tools and versioned curriculum
### Priority 3
- Expand A2 systematically, then B1/B2/C1 with CEFR outcome mapping

## Quality gates
- Preserve working existing features during changes.
- Test key navigation, progress persistence, mobile layout, audio controls, microphone fallback and exam workflows.
- Content review by French language educator; check naturalness, register, grammatical accuracy and Arabic explanation quality.
