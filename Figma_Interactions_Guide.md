# Figma Interactions & Animations Guide

## Prototype Flow Setup

### Main User Journey
```
Start Screen → Trip Summary → [Charging Modal] → Alternative Routes → Live Navigation
```

### Screen Connections
1. **Start Screen**
   - "Plan Route" button → Trip Summary (Slide Right)
   - Input fields → Location picker modal (Fade)
   - Recent trip cards → Auto-fill inputs

2. **Trip Summary Screen**
   - "View Route" button → Alternative Routes (Slide Right)
   - "Start Trip" button → Live Navigation (Slide Up)
   - Charging stop cards → Charging Modal (Fade)
   - Map tap → Full screen map

3. **Charging Stop Modal**
   - Close button → Back to Trip Summary (Fade)
   - "Add to Route" → Update route, close modal

4. **Alternative Routes Screen**
   - "Select Route" → Back to Trip Summary (Slide Left)
   - Route cards → Selection state

5. **Live Navigation Screen**
   - "Pause" → Pause navigation
   - "End Trip" → Confirmation modal

## Animation Specifications

### Transitions
- **Slide Right**: 300ms, Ease Out
- **Slide Left**: 300ms, Ease Out
- **Slide Up**: 400ms, Ease Out
- **Fade**: 250ms, Ease In/Out

### Micro-interactions
- **Button Press**: Scale 95%, 100ms
- **Card Tap**: Elevation +2px, 200ms
- **Input Focus**: Border color change, 150ms
- **Loading**: Skeleton animation, 1.5s loop

### Smart Animate Properties
- Position: ✅ Enable
- Size: ✅ Enable
- Opacity: ✅ Enable
- Scale: ✅ Enable
- Fill: ✅ Enable (for color changes)

## Interactive States

### Buttons
- **Default**: Normal appearance
- **Hover**: Slight elevation, color change
- **Pressed**: Scale down, darker color
- **Disabled**: Reduced opacity, no interaction

### Cards
- **Default**: Normal shadow
- **Hover**: Increased shadow
- **Selected**: Green border, checkmark
- **Loading**: Skeleton animation

### Input Fields
- **Default**: Gray border
- **Focus**: Green border, label animation
- **Error**: Red border, shake animation
- **Success**: Green border, checkmark

## Prototype Settings

### Device Frame
- **Frame**: iPhone 12 Pro (375x812px)
- **Background**: #F5F5F5
- **Status Bar**: Include

### Interaction Settings
- **Trigger**: On Tap
- **Action**: Navigate to
- **Animation**: Smart Animate
- **Easing**: Ease Out
- **Duration**: 300ms (default)

### Overlay Settings
- **Background**: #000000, 50% opacity
- **Animation**: Fade in/out
- **Duration**: 250ms

## Testing Checklist

### Navigation Flow
- [ ] Start → Trip Summary works
- [ ] Trip Summary → Alternative Routes works
- [ ] Trip Summary → Live Navigation works
- [ ] Modal opens and closes properly
- [ ] Back buttons work correctly

### Interactions
- [ ] Button press animations work
- [ ] Card selection states work
- [ ] Input focus states work
- [ ] Loading states display properly

### Responsiveness
- [ ] Touch targets are 44px minimum
- [ ] Text is readable on mobile
- [ ] Buttons are easy to tap
- [ ] Cards have proper spacing

## Export Settings

### Prototype
- **Format**: Figma prototype link
- **Device**: iPhone 12 Pro
- **Background**: Include
- **Hotspots**: Show on hover

### Assets
- **Icons**: SVG, 24x24px
- **Screenshots**: PNG, 375x812px
- **Components**: PNG, actual size

## Developer Notes

### Implementation Priority
1. **High**: Navigation flow, basic interactions
2. **Medium**: Micro-animations, loading states
3. **Low**: Advanced animations, haptic feedback

### Technical Considerations
- Use CSS transitions for web implementation
- Implement proper touch event handling
- Ensure accessibility compliance
- Test on actual mobile devices 