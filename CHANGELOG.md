# Changelog

All notable changes to the Cognitive Enhancement website will be documented in this file.

## [2.7.8] - 2026-01-21

### Changed
- **Enhanced Tool Card Interactivity** - Added improved hover effects and visual feedback to tool cards
- **Better Shadow Effects** - Added shadow transitions for more depth and visual feedback
- **Improved UX Consistency** - Made tool cards feel more interactive with enhanced visual cues

### Technical
- Added shadow transitions to ToolCard component
- Enhanced hover effects with shadow-accent/10
- Improved visual feedback for tool card interactions

---

## [2.7.8] - 2026-01-21

### Changed
- **Favicon and Social Preview Images** - Updated to use local files from public folder (@public/favicon.png and @public/socialmediapreview.png)
- **Improved Performance** - Using local assets instead of external URLs for better loading speed
- **Enhanced SEO** - Proper local OpenGraph and Twitter card images for better social sharing

### Technical
- Updated index.html to reference local favicon and social preview images
- Changed external URLs to local paths for better performance
- Fixed MIME type for favicon to image/png

---

## [2.7.7] - 2026-01-21

### Changed
- **Enhanced Card Interactivity** - Added hover effects and cursor indicators to guide cards and other interactive elements
- **Improved UX Consistency** - Made more elements feel interactive with visual feedback
- **Better Visual Feedback** - Added hover transitions to more components for better user experience

### Technical
- Added cursor-pointer and hover:border-accent/40 to interactive cards
- Applied consistent hover effects across multiple components
- Enhanced visual feedback for user interactions

---

## [2.7.6] - 2026-01-21

### Fixed
- **External Link Attributes** - Fixed Link components to use proper anchor tags for external links with target="_blank" and rel="noopener noreferrer"

### Changed
- **Improved Compatibility** - Ensured all external links work properly without breaking the application
- **Maintained UX** - Kept all visual enhancements and functionality while fixing compatibility issues

### Technical
- Replaced Link components with external URLs with proper anchor tags
- Maintained all visual styling and interactive elements
- Fixed React Router compatibility issues with external links

---

## [2.7.5] - 2026-01-21

### Added
- **Clickable Cards** - Made Foundation pillar cards fully clickable to navigate to respective pages
- **Enhanced UX** - Users can now click anywhere on a card instead of just the text link

### Changed
- **Improved Navigation Flow** - Better user experience with full-card interactivity
- **Consistent Clickable Areas** - All pillar cards now behave consistently with full-click functionality
- **Better Visual Feedback** - Hover effects now indicate entire card is interactive

### Technical
- Wrapped card content in Link components for full-card interactivity
- Maintained all visual styling and hover effects
- Preserved animation functionality within clickable cards

---

## [2.7.4] - 2026-01-21

### Added
- **Glossary Search Functionality** - Added search bar to Glossary page allowing users to search for terms and definitions
- **Filtering Capability** - Terms now filter in real-time as users type in the search field
- **Search Results Indicator** - Shows number of matching terms out of total terms

### Changed
- **Enhanced Glossary UX** - Improved user experience with searchable reference
- **Empty State Handling** - Added helpful message when no terms match the search query
- **Improved Layout** - Better spacing and visual hierarchy for search and results

### Technical
- Implemented search functionality with useState hook
- Added filtering algorithm for term and definition matching
- Created responsive search UI with proper styling

---

## [2.7.3] - 2026-01-21

### Added
- **Cognitive Assessment Terms** - Added comprehensive list of cognitive assessment abbreviations and terms (WAIS, FSIQ, WMI, PSI, VCI, FRI, etc.) to Glossary page
- **Assessment Category** - New category for cognitive assessment terminology with detailed definitions
- **Clinical Terminology** - Added DSM-5 and other clinical diagnostic terms to glossary

### Changed
- **Enhanced Glossary** - Expanded with 40+ new terms related to cognitive assessment and intelligence testing
- **Improved Reference** - Better resource for understanding community terminology and abbreviations
- **Corrected G-Factor Terms** - Updated G-factor terms (Gf, Gc, etc.) to display with proper subscript formatting (G<sub>f</sub>)
- **Removed JCTI Entry** - Removed JCTI term as requested

### Technical
- Added 40+ new terms to glossary with proper categorization
- Updated glossary component to handle new terms and categories
- Implemented subscript formatting for G-factor terms
- Removed JCTI entry from glossary

---

## [2.7.2] - 2026-01-21

### Added
- **Cognitive Assessment Terms** - Added comprehensive list of cognitive assessment abbreviations and terms (WAIS, FSIQ, WMI, PSI, VCI, FRI, Gf, Gc, etc.) to Glossary page
- **Assessment Category** - New category for cognitive assessment terminology with detailed definitions
- **Clinical Terminology** - Added DSM-5 and other clinical diagnostic terms to glossary

### Changed
- **Enhanced Glossary** - Expanded with 40+ new terms related to cognitive assessment and intelligence testing
- **Improved Reference** - Better resource for understanding community terminology and abbreviations

### Technical
- Added 40+ new terms to glossary with proper categorization
- Updated glossary component to handle new terms and categories

---

## [2.7.1] - 2026-01-21

### Fixed
- **Broken Links Issue** - Corrected external links in guide pages to use anchor tags instead of Link components to prevent page crashes

### Technical
- Replaced Link components with target="_blank" with proper anchor tags for external links
- Maintained all functionality while fixing the routing issue that caused blank page

---

## [2.7.0] - 2026-01-21

### Added
- **Direct Tool Links** - Added direct access links to respective tools on each guide page
- **Tool-Specific CTAs** - Each guide now has a primary CTA linking to the corresponding tool
- **Browse All Tools Option** - Added secondary link to tools page for exploring other options

### Changed
- **Enhanced Guide Pages** - Each guide now includes direct access to the respective training tool
- **Improved User Flow** - Users can now go directly from guide to the specific tool
- **Better Call-to-Actions** - More specific and actionable links on each guide page

### Technical
- Updated all guide pages with direct tool links
- Added target="_blank" for external tool links (FIXED in 2.7.1)
- Enhanced CTA sections with tool-specific actions

---

## [2.6.0] - 2026-01-21

### Added
- **Main Guides Page** - Central hub at `/guides` displaying all training methods as cards
- **Info Modals** - Added info buttons to Tools page that open modals with method summaries
- **Detailed Guide Links** - Modals include links to detailed guides for each method
- **Navigation Update** - Guides dropdown now points to main guides page instead of N-Back

### Changed
- **Improved Navigation Flow** - Users now navigate from Guides to specific method guides
- **Enhanced Tool Cards** - Added info buttons next to open buttons on tool cards
- **Better User Experience** - More intuitive flow from tools to detailed guides

### Technical
- Created main Guides page with method cards
- Implemented InfoModal component for tool summaries
- Updated navigation structure to improve user flow
- Enhanced ToolCard component with info modals

---

## [2.5.0] - 2026-01-21

### Added
- **N-Back Training Guide** - Comprehensive guide to optimizing N-Back training with protocols and techniques
- **RRT Training Guide** - Detailed guide for Relational Reasoning Training with progression paths and strategies
- **CCT Training Guide** - Complete guide to Cognitive Control Training with benefits and approaches
- **Aposner Training Guide** - Comprehensive guide to Aposner training for semantic encoding
- **3D-MOT Training Guide** - Detailed guide to Multiple Object Tracking with concentration requirements
- **UFOV Training Guide** - Complete guide to Useful Field of View training with real-world applications
- **New Navigation** - Added "Guides" dropdown to header with links to all training guides
- **Footer Links** - Added "Training Guides" section to footer with links to all guides

### Changed
- **Enhanced Training Documentation** - Added comprehensive guides for all cognitive training methods
- **Improved Navigation** - Organized all training guides under a single "Guides" menu
- **Expanded Resources** - More detailed information on optimal training practices for each method

### Technical
- Created 6 new guide pages with detailed training protocols
- Added routes for all new guide pages
- Integrated guides into existing navigation structure

---

## [2.4.3] - 2026-01-21

### Added
- **Internal Navigation Links** - Converted external links to React Router links for smooth page transitions
- **Smooth Animations** - Added Framer Motion animations to modals and UI elements for consistent experience
- **Sleep Data Modal** - New modal interface for adding sleep data with hours, quality, and notes
- **Numeric Input Validation** - Duration and metric fields now accept only numbers in session modal
- **Enhanced Session Cards** - Improved visual styling with icons and better layout

### Changed
- **Removed Foundation Inputs** - Removed direct sleep and exercise inputs from main view
- **Replaced with Sleep Button** - Added "Add Sleep" button that opens dedicated modal
- **Improved Session Display** - Enhanced visual appearance with icons and better organization
- **Updated Duration Format** - Duration now automatically adds 'min' suffix
- **Better UI Styling** - More aesthetically pleasing card design with proper spacing

### Technical
- Added React Router Link components for internal navigation
- Added Framer Motion animations to modals and UI elements
- Added validation for numeric-only inputs
- Implemented dedicated sleep data management
- Enhanced UI components with icons and improved layout

---

## [2.4.2] - 2026-01-21

### Added
- **Smooth Animations** - Added Framer Motion animations to modals and UI elements for consistent experience
- **Sleep Data Modal** - New modal interface for adding sleep data with hours, quality, and notes
- **Numeric Input Validation** - Duration and metric fields now accept only numbers in session modal
- **Enhanced Session Cards** - Improved visual styling with icons and better layout

### Changed
- **Removed Foundation Inputs** - Removed direct sleep and exercise inputs from main view
- **Replaced with Sleep Button** - Added "Add Sleep" button that opens dedicated modal
- **Improved Session Display** - Enhanced visual appearance with icons and better organization
- **Updated Duration Format** - Duration now automatically adds 'min' suffix
- **Better UI Styling** - More aesthetically pleasing card design with proper spacing

### Technical
- Added Framer Motion animations to modals and UI elements
- Added validation for numeric-only inputs
- Implemented dedicated sleep data management
- Enhanced UI components with icons and improved layout

---

## [2.4.1] - 2026-01-21

### Added
- **Sleep Data Modal** - New modal interface for adding sleep data with hours, quality, and notes
- **Numeric Input Validation** - Duration and metric fields now accept only numbers in session modal
- **Enhanced Session Cards** - Improved visual styling with icons and better layout

### Changed
- **Removed Foundation Inputs** - Removed direct sleep and exercise inputs from main view
- **Replaced with Sleep Button** - Added "Add Sleep" button that opens dedicated modal
- **Improved Session Display** - Enhanced visual appearance with icons and better organization
- **Updated Duration Format** - Duration now automatically adds 'min' suffix
- **Better UI Styling** - More aesthetically pleasing card design with proper spacing

### Technical
- Added validation for numeric-only inputs
- Implemented dedicated sleep data management
- Enhanced UI components with icons and improved layout

---

## [2.4.0] - 2026-01-21

### Added
- **Training Log Modal** - New modal interface for adding training sessions with form fields
- **Improved UX** - Single day focus for training log instead of multi-day navigation
- **Non-editable Session Cards** - Added card-like display for logged sessions with clean formatting

### Changed
- **Removed New Day Option** - Simplified training log to focus on current day only
- **Enhanced Session Addition** - Replaced inline session addition with structured modal form
- **Streamlined UI** - Cleaner interface without day navigation complexity
- **Session Display** - Converted editable session rows to non-editable card format

### Fixed
- **Duplicate Date Issue** - Eliminated confusion from multiple days with same date

### Technical
- Integrated Dialog component for modal functionality
- Updated state management for modal form handling
- Implemented card-based session display with proper formatting

---

## [2.3.0] - 2026-01-21

### Added
- **Glossary Page** (`/glossary`) - Comprehensive reference of cognitive science terms (neuroplasticity, BDNF, stimulus, etc.) from community docs
- **Training Log Persistence** - Data now saved to localStorage so entries persist between sessions
- **Progress Visualization** (`/progress`) - Weekly/monthly charts showing training trends over time with metrics like total minutes, session count, and performance
- **Multi-Day Training Log** - Ability to add and navigate between multiple training days (DEPRECATED in v2.4.0)
- **Data Export/Import Controls** - Clear data functionality for managing training logs

### Changed
- **Enhanced Training Log UI** - Added day navigation, new day button, and improved layout (MODIFIED in v2.4.0)
- **Added Progress Analytics** - Visual charts using Recharts to display training trends
- **Updated Navigation** - Added Glossary and Progress links to header and footer
- **Improved Data Handling** - Training log now supports multiple days and persistent storage (MODIFIED in v2.4.0)

### Technical
- Integrated Recharts for data visualization
- Implemented localStorage persistence for training data
- Created reusable chart components with proper data processing
- Added date parsing and metric calculation utilities

---

## [2.2.0] - 2026-01-21

### Added
- **Scroll to Top on Navigation** - Pages now automatically scroll to top when navigating between routes
- **Meditation Pillar Page** (`/foundations/meditation`) - New page covering attention training through meditation
- **Social Interaction Pillar Page** (`/foundations/social`) - New page on cognitive benefits of meaningful social engagement
- **Terms & Definitions** - Added neuroplasticity, neuron, stimulus terminology from community docs

### Changed
- **Renamed "Foundations" to "The 5 Pillars"** - Updated across all navigation, headers, footers, and content
- **Homepage Pillars Section** - Now displays all 5 pillars in a responsive grid instead of just 3
- **"View All" → "View Details"** - Updated CTA text on homepage pillars section
- **Navigation Dropdowns** - Added Meditation and Social Interaction to the 5 Pillars dropdown
- **Footer Links** - Updated to include all 5 pillars
- **FAQ Categories** - Renamed "Foundations" category to "The 5 Pillars", added meditation FAQ
- **Breadcrumbs** - All pillar subpages now show "The 5 Pillars" in breadcrumb

### Technical
- Created `ScrollToTop` component using React Router's `useLocation` hook
- Added new routes for `/foundations/meditation` and `/foundations/social`

---

## [2.1.0] - 2026-01-21

### Added
- **Vercel SPA Routing Fix** - Added `vercel.json` configuration to properly handle client-side routing on Vercel deployments (fixes 404 errors on page refresh)
- **Custom Favicon & Branding** - Replaced default favicon with custom neural brain logo
- **Interactive Training Log** - Users can now input their own training data:
  - Add/remove training sessions
  - Log session type, duration, and metrics
  - Track foundations (sleep, exercise)
  - Note real-world transfer observations
  - View calculated daily stats

### Changed
- **Light Mode Color Scheme** - Completely redesigned for a sophisticated warm aesthetic:
  - Rich amber-gold accents instead of generic blue
  - Warm taupe backgrounds with better contrast
  - Professional color balance matching the dark mode quality

- **Methods Page Redesign**
  - Enhanced principle cards with gradient icons
  - Better visual hierarchy with feature-card styling
  - Neural pattern backgrounds

- **Tools Page Redesign**
  - Structured training stack section with icons
  - Enhanced tool cards with hover effects
  - Better organized beginner/intermediate/advanced progression

- **FAQ Page Redesign**
  - Category icons for visual organization
  - Enhanced accordion styling with hover states
  - Improved CTA section with Discord link

- **Community Page Redesign**
  - Bold Discord CTA with gradient background
  - Feature cards with animated icons
  - Philosophy principles grid
  - "Built by Practitioners" section

- **Foundations Page Redesign**
  - Color-coded foundation cards (sleep, nutrition, exercise)
  - Visual hierarchy improvement
  - Interactive hierarchy section with numbered steps

### Removed
- All references to "Lovable" branding from HTML meta tags and index.html
- Default Lovable favicon and OpenGraph images

### Technical
- Updated light mode CSS variables for richer, warmer palette
- Added vercel.json for SPA fallback routing
- Made Training Log fully interactive with React state management

---

## [2.0.0] - 2026-01-21

### Added
- **Dark Mode Toggle** - Default dark theme with toggleable light mode, persisted in localStorage
- **Training Log Template Page** (`/training-log`) - Comprehensive example showing how to track daily cognitive training

### Changed
- **Complete Visual Redesign** - "Neural Laboratory" aesthetic
  - New typography: JetBrains Mono for headings, Inter for body
  - Refined dark-first color palette with electric amber accent
  - Deep space backgrounds with warm accent glows
  - Enhanced glassmorphism navigation and components

---

## [1.0.0] - 2026-01-20

### Added
- Initial website creation
- PROJECT_CONTEXT.md for full project documentation
- Custom design system with scientific, dignified aesthetic
- Complete site structure with multi-page navigation
- All official tool links integrated