# Access Haiti Website Design Guidelines

## Design Approach
**Reference-Based Design:** Directly inspired by Verizon's telecommunications website aesthetic - bold, modern, product-focused layout with strong promotional emphasis. This approach suits Access Haiti's positioning as Haiti's premium fiber and mobile provider.

## Core Design Principles
1. **Bold Product Showcase:** Feature devices, routers, and service offerings prominently with high-quality imagery
2. **Deal-Forward Design:** Promotions and pricing take center stage, visible immediately
3. **Clear Service Hierarchy:** Internet → Mobile → TV → Business, in order of prominence
4. **Trust & Coverage:** Emphasize network reliability and coverage throughout

## Color Palette

### Primary Colors (Light Mode)
- **Access Red:** 0 85% 50% - Primary brand color for CTAs, headers, accents
- **Deep Navy:** 220 40% 15% - Typography, headers, serious messaging
- **Pure White:** 0 0% 100% - Backgrounds, card surfaces
- **Light Gray:** 220 10% 96% - Section backgrounds, subtle dividers

### Primary Colors (Dark Mode)
- **Access Red:** 0 85% 55% - Slightly brighter for dark backgrounds
- **Charcoal Black:** 220 15% 10% - Main background
- **Slate Gray:** 220 10% 20% - Card backgrounds, elevated surfaces
- **Soft White:** 0 0% 95% - Primary text

### Accent Colors
- **Electric Blue:** 210 100% 55% - 4G LTE features, mobile services
- **Success Green:** 142 70% 45% - Availability indicators, checkmarks
- **Warning Amber:** 38 90% 55% - Limited time offers, urgency indicators

## Typography

### Font Families
- **Primary:** 'Inter' or 'SF Pro Display' via Google Fonts - Clean, modern, highly readable
- **Headings:** 'Inter' Bold/Black weights - Strong presence
- **Body:** 'Inter' Regular/Medium - Optimal legibility

### Scale & Hierarchy
- **Hero Headline:** text-6xl lg:text-7xl font-black - Massive, bold statements
- **Section Headers:** text-4xl lg:text-5xl font-bold - Clear section breaks
- **Card Titles:** text-2xl font-semibold - Product/plan names
- **Body Text:** text-base lg:text-lg - Comfortable reading
- **Small Print:** text-sm - Legal, footnotes

## Layout System

### Spacing Primitives
Use Tailwind units: **4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Grid gaps: gap-6 to gap-8
- Element margins: mb-4, mt-8, etc.

### Container Strategy
- **Full-width sections:** w-full with inner max-w-7xl mx-auto px-6
- **Content sections:** max-w-6xl for balanced width
- **Narrow content:** max-w-4xl for pricing, forms

### Grid Patterns
- **Deals/Plans:** grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- **Features:** grid-cols-1 lg:grid-cols-2 (two-column split)
- **Services:** grid-cols-1 md:grid-cols-3 (three equal columns)

## Component Library

### Navigation
- **Fixed top bar:** Sticky navigation with logo left, main menu center, CTA buttons right
- **Menu items:** Internet | Mobile | TV | Business | Deals | Coverage
- **Mobile:** Hamburger menu with full-screen overlay
- **CTA buttons:** "Check Availability" (outline) + "View Deals" (solid red)

### Hero Sections
- **Height:** 80vh minimum with compelling imagery
- **Layout:** Split 50/50 - Left: Bold headline + subtext + dual CTAs, Right: Large device/service image
- **CTAs:** Primary red button + Secondary outline button with backdrop blur
- **Overlay:** Subtle dark gradient for text readability on images

### Pricing Cards
- **Structure:** Elevated white cards with hover lift effect
- **Header:** Plan name + speed/features badge
- **Price:** Massive text-5xl pricing with /month indicator
- **Features:** Checkmark list with green icons
- **CTA:** Full-width button at bottom
- **Highlight:** "Most Popular" badge with red background

### Promotional Banners
- **Top banner:** Thin strip for urgent deals (free installation, limited offers)
- **Section banners:** Full-width with gradient background, centered text, strong CTA
- **Badges:** "New," "50% Off," "Free Trial" overlays on cards

### Forms
- **Coverage Checker:** Large input with location icon, prominent "Check" button
- **Contact Form:** Two-column layout (form left, info/map right)
- **Inputs:** Rounded borders, clear labels, focus states with red accent

### Data Displays
- **Speed Comparison:** Horizontal bar charts showing download/upload speeds
- **Coverage Map:** Interactive map with coverage zones in brand colors
- **Channel Grid:** Logo wall showing TV channel availability

## Images

### Hero Images
- **Homepage:** Large hero image showing happy Haitian family using tablets/phones with fiber internet - warm, authentic photography
- **Internet Page:** Close-up of fiber optic cables glowing blue/red, or modern router with speed visual effects
- **Mobile Page:** Hand holding smartphone with 4G LTE signal indicator, Haiti landscape background
- **TV Page:** Living room setting with large screen showing Télehaiti content
- **Business Page:** Professional Haiti office environment with networking equipment

### Product Images
- **Devices:** High-quality renders of routers, hotspots, modems on white background with subtle shadows
- **Service Icons:** Custom illustrated icons for fiber, mobile, TV in brand colors
- **Coverage Visualization:** Map of Haiti with network coverage overlay

### Supporting Imagery
- **Testimonials:** Real customer photos (Haitian families, businesses)
- **Installation:** Technicians installing fiber in Haiti neighborhoods
- **Lifestyle:** People streaming, working remotely, gaming - showing service benefits

## Page-Specific Guidelines

### Homepage
- Large hero with current major promotion (iPhone/device deal or fiber offer)
- Featured deals section (3-4 prominent offers in grid)
- Service overview cards (Internet, Mobile, TV, Business)
- Coverage highlight section
- Bundle promotion (All-Access $69 offer)
- Trust indicators (speeds, coverage stats)

### Internet Services Page
- Hero: "Haiti's Fastest Fiber" with speed emphasis
- Speed comparison table (100 Mbps to 1 Gbps)
- Pricing cards with Télehaiti TV inclusion
- FiberGuard protection add-on section
- Installation details and free installation promo
- Coverage checker tool

### Mobile 4G LTE Page
- Hero: Network coverage map prominence
- Hotspot device showcase with specs
- Unlimited data emphasis (no caps messaging)
- Plan comparison (starting $39.99)
- Device connection info (up to 8 devices)
- Coverage guarantee section

### TV Services (Télehaiti) Page
- Hero: Channel grid preview
- 175+ HD channels showcase with logos
- Pricing tiers ($5+ standalone, free with internet)
- Content categories (local, international, sports, movies)
- Streaming capability highlight
- Bundle savings calculator

### All-Access Bundle Page
- Hero: "$69/month - Everything Included" massive headline
- Service breakdown (what's included)
- Savings calculator vs individual services
- Feature comparison table
- Promotional add-ons (50% off third service)
- Simple sign-up flow

### Business Solutions Page
- Professional hero with Haiti business imagery
- Service categories in grid (Fixed IP, Cameras, IT Management, Private Networks)
- Enterprise feature highlights
- Case studies or client logos
- Dedicated support emphasis
- Request quote form

### Coverage/Availability Page
- Large interactive map of Haiti
- Address/location input tool
- Fiber vs 4G LTE availability toggle
- Service area list
- Alternative options (Air Fiber backup)
- Contact for expansion areas

### Contact Page
- Two-column: Form left, contact info + map right
- Store location with address (Autoroute de Delmas)
- Multiple phone numbers clearly displayed
- Business hours
- VIP support mention
- Social media links

### Deals/Promotions Page
- Grid of current offers (pay 6/12 month discounts)
- Featured deal hero
- Device trade-in promotions
- Bundle savings
- Terms and conditions (expandable)
- CTA: "Claim Offer" buttons

## Animations & Interactions

**Minimal Animations - Use Sparingly:**
- Card hover: Subtle lift (translateY -4px) with shadow increase
- Button hover: Scale 1.02 with smooth transition
- Hero entrance: Fade in with slight slide up on page load
- Scroll reveal: Fade in elements as they enter viewport (optional on lower sections)

**No Complex Animations:** Avoid parallax, complex transitions, or distracting motion graphics

## Mobile Responsiveness
- Stack all grids to single column on mobile
- Hero becomes full-height stacked layout (text above image)
- Navigation collapses to hamburger menu
- Touch-friendly button sizes (min 44px height)
- Simplified pricing tables on mobile (swipe carousel)