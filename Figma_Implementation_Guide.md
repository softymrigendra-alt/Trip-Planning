# Figma Implementation Guide - EV Trip Planning

## Step-by-Step Figma Setup

### 1. Create New Figma File
- **Frame Size**: 375x812px (iPhone 12 Pro)
- **Background**: #F5F5F5
- **Grid**: 8px baseline grid

### 2. Design System Setup

#### Color Styles
Create these color styles in Figma:
```
Primary Green: #00C853
Secondary Blue: #2196F3
Accent Orange: #FF9800
Neutral Gray: #F5F5F5
Dark Gray: #424242
White: #FFFFFF
Red: #F44336
```

#### Typography Styles
Create these text styles:
```
Heading 1: SF Pro Display, 24px, Bold, #424242
Heading 2: SF Pro Display, 20px, Semibold, #424242
Heading 3: SF Pro Display, 18px, Medium, #424242
Body Large: SF Pro Display, 16px, Regular, #424242
Body Medium: SF Pro Display, 14px, Regular, #424242
Body Small: SF Pro Display, 12px, Regular, #666666
Button Text: SF Pro Display, 16px, Semibold, #FFFFFF
```

#### Component Library
Create these reusable components:

### 3. Screen 1: Start Screen

#### Header Component
```
Frame: 375x60px
- Back Button: 44x44px, left-aligned
- Title: "Plan Your Trip", center-aligned
- Background: #FFFFFF
- Shadow: 0px 2px 8px rgba(0,0,0,0.1)
```

#### Input Field Component
```
Frame: 343x56px (16px margins)
- Background: #FFFFFF
- Border: 1px solid #E0E0E0
- Border Radius: 8px
- Padding: 16px
- Icon: 24x24px, left-aligned
- Text: 14px, #666666 (placeholder)
- Focus State: Border color #00C853
```

#### Primary Button Component
```
Frame: 343x48px (16px margins)
- Background: #00C853
- Border Radius: 8px
- Text: "Plan Route", 16px, Semibold, #FFFFFF
- Shadow: 0px 4px 12px rgba(0,200,83,0.3)
- Hover State: Background #00B248
```

#### Recent Trip Card Component
```
Frame: 280x80px
- Background: #FFFFFF
- Border Radius: 12px
- Shadow: 0px 2px 8px rgba(0,0,0,0.1)
- Padding: 16px
- Icons: 20x20px
- Text: 14px, #424242
```

### 4. Screen 2: Trip Summary Screen

#### Map Container
```
Frame: 375x240px
- Background: #E8F5E8 (placeholder for map)
- Border Radius: 0px (full width)
- Overlay: Route line with #00C853, 3px stroke
- Pins: Start (green), End (red), Charging (orange)
```

#### Trip Overview Card
```
Frame: 343x88px (16px margins)
- Background: #FFFFFF
- Border Radius: 12px
- Shadow: 0px 4px 16px rgba(0,0,0,0.1)
- Padding: 20px
- Icons: 20x20px
- Text: 16px, #424242
```

#### Charging Stop Card
```
Frame: 343x96px (16px margins)
- Background: #FFFFFF
- Border Radius: 12px
- Shadow: 0px 2px 8px rgba(0,0,0,0.1)
- Padding: 16px
- Charger Icon: 24x24px
- Amenity Icons: 16x16px
- Status Badge: Available/Busy/Offline
```

### 5. Screen 3: Charging Stop Modal

#### Modal Container
```
Frame: 343x600px (16px margins)
- Background: #FFFFFF
- Border Radius: 16px (top corners)
- Shadow: 0px 8px 32px rgba(0,0,0,0.2)
- Overlay: #000000, 50% opacity
```

#### Modal Header
```
Frame: 343x60px
- Close Button: 44x44px, right-aligned
- Title: 20px, Semibold, #424242
- Divider: 1px solid #E0E0E0
```

#### Detail Section
```
Frame: 343x120px
- Background: #F8F9FA
- Border Radius: 8px
- Padding: 16px
- Icons: 20x20px
- Labels: 12px, #666666
- Values: 14px, #424242
```

### 6. Screen 4: Alternative Routes

#### Route Card Component
```
Frame: 343x120px (16px margins)
- Background: #FFFFFF
- Border Radius: 12px
- Shadow: 0px 2px 8px rgba(0,0,0,0.1)
- Padding: 20px
- Ranking Badge: 24x24px (🥇🥈🥉)
- Metrics: 16px, #424242
- Features: 14px, #666666
- Selection State: Border #00C853, 2px
```

### 7. Screen 5: Live Navigation

#### Navigation Map
```
Frame: 375x500px
- Background: #E8F5E8 (placeholder for map)
- Route Overlay: #00C853, 4px stroke
- Turn Indicators: Large arrows, #FFFFFF background
```

#### Direction Card
```
Frame: 343x80px (16px margins)
- Background: #FFFFFF
- Border Radius: 12px
- Shadow: 0px 4px 16px rgba(0,0,0,0.15)
- Padding: 20px
- Direction Text: 18px, Semibold, #424242
- Distance Text: 14px, #666666
```

#### Battery Status Bar
```
Frame: 343x60px (16px margins)
- Background: #FFFFFF
- Border Radius: 8px
- Shadow: 0px 2px 8px rgba(0,0,0,0.1)
- Padding: 16px
- Battery Icon: 24x24px
- Progress Bar: #00C853 background
- Text: 14px, #424242
```

#### Control Buttons
```
Frame: 343x64px (16px margins)
- Pause Button: 160x48px, #FFFFFF background, #00C853 border
- End Button: 160x48px, #F44336 background
- Border Radius: 8px
- Icons: 24x24px
- Text: 16px, Semibold
```

## Interactive Prototype Setup

### Screen Transitions
1. **Start → Trip Summary**: Slide right, 300ms ease
2. **Trip Summary → Charging Modal**: Fade in, 250ms ease
3. **Trip Summary → Alternative Routes**: Slide right, 300ms ease
4. **Alternative Routes → Trip Summary**: Slide left, 300ms ease
5. **Trip Summary → Live Navigation**: Slide up, 400ms ease

### Micro-interactions
1. **Button Press**: Scale 95%, 100ms ease
2. **Card Tap**: Elevation increase, 200ms ease
3. **Input Focus**: Border color change, 150ms ease
4. **Loading State**: Skeleton animation, 1.5s loop

### Smart Animate Properties
- **Position**: Enable for slide transitions
- **Size**: Enable for modal presentations
- **Opacity**: Enable for fade effects
- **Scale**: Enable for button feedback

## Asset Specifications

### Icons (24x24px)
```
Navigation Icons:
- Back Arrow: ←
- Location Pin: 📍
- Target: 🎯
- Car: 🚗

Charging Icons:
- Battery: 🔋
- Lightning: ⚡
- Plug: 🔌
- Charger: ⚡

Amenity Icons:
- Food: 🍕
- Restroom: 🚻
- Coffee: ☕
- WiFi: 📶
- Parking: 🅿️

Status Icons:
- Available: ✅
- Busy: ⏳
- Offline: ❌
- Traffic: 🚗
```

### Images
```
Map Placeholder: 375x240px, #E8F5E8
Charger Logos: 48x48px (Tesla, Electrify America, etc.)
Vehicle Icons: 32x32px (Tesla, BMW, etc.)
```

## Export Settings

### Icons
- **Format**: SVG
- **Size**: 24x24px, 32x32px
- **Background**: Transparent

### Screenshots
- **Format**: PNG
- **Size**: 375x812px
- **Background**: Include
- **Quality**: 2x for retina

### Components
- **Format**: PNG
- **Size**: Actual size
- **Background**: Transparent
- **Quality**: 1x

## Developer Handoff Checklist

### Design Tokens
- [ ] Color palette with hex codes
- [ ] Typography scale with font weights
- [ ] Spacing system (8px grid)
- [ ] Border radius values
- [ ] Shadow specifications

### Components
- [ ] All interactive states documented
- [ ] Hover and focus states defined
- [ ] Loading and error states included
- [ ] Accessibility considerations noted

### Interactions
- [ ] Prototype flows created
- [ ] Animation timings specified
- [ ] Transition types documented
- [ ] Touch targets verified (44px minimum)

### Assets
- [ ] Icons exported in multiple formats
- [ ] Images optimized for web
- [ ] Screenshots captured at correct resolution
- [ ] Component library organized

## Quality Assurance

### Visual Consistency
- [ ] All screens follow design system
- [ ] Spacing is consistent (8px grid)
- [ ] Typography hierarchy is clear
- [ ] Color usage is appropriate

### Usability
- [ ] Touch targets are 44px minimum
- [ ] Text contrast meets WCAG AA
- [ ] Navigation is intuitive
- [ ] Error states are clear

### Technical Feasibility
- [ ] Components are reusable
- [ ] Animations are performant
- [ ] Assets are optimized
- [ ] Responsive considerations included 