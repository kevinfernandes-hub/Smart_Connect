# Frontend Quick Reference

## File Locations & Purposes

| File | Purpose | Lines |
|------|---------|-------|
| `src/index.jsx` | React entry point | 16 |
| `src/App.jsx` | Main router & auth | 34 |
| `src/pages/Login.jsx` | Phone + OTP login | 224 |
| `src/pages/Signup.jsx` | Registration form | 246 |
| `src/pages/Dashboard.jsx` | Crop monitoring | 250+ |
| `src/components/Common/FormInput.jsx` | Form field component | 45 |
| `src/components/Common/FormButton.jsx` | Submit button component | 35 |
| `src/components/Dashboard/StressStatusCard.jsx` | Stress indicator | 60 |
| `src/components/Dashboard/StressTimeline.jsx` | Event timeline | 77 |
| `src/context/AuthContext.jsx` | Auth state (Context API) | 50 |
| `src/styles/index.css` | Global design system | 205 |
| `src/styles/auth.css` | Auth pages styling | 400 |
| `src/styles/dashboard.css` | Dashboard styling | 600+ |

## Key Color Variables

```css
--color-success: #2e7d32;    /* Green */
--color-warning: #ed6c02;    /* Amber */
--color-error: #d32f2f;      /* Red */
--color-primary: #1976d2;    /* Blue */
```

## Key Spacing Variables

```css
--space-xs: 4px
--space-sm: 8px
--space-md: 12px
--space-lg: 16px
--space-xl: 20px
--space-2xl: 24px
--space-3xl: 32px
```

## Routes

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | Dashboard | Home page (protected) |
| `/login` | Login | Phone + OTP login |
| `/signup` | Signup | User registration |
| `/dashboard` | Dashboard | Alternate dashboard route |

## Component Props

### FormInput
```jsx
<FormInput
  label="string"
  name="string"
  type="text|tel|email|password"
  value="string"
  onChange="function"
  placeholder="string"
  error="string"
  required="boolean"
  icon="string"
/>
```

### FormButton
```jsx
<FormButton
  label="string"
  loading="boolean"
  disabled="boolean"
  type="button|submit"
  variant="primary|secondary"
  fullWidth="boolean"
  icon="string"
/>
```

### StressStatusCard
```jsx
<StressStatusCard
  stressType="Water|Temperature|Nutrients|Pest"
  severity="low|moderate|high"
/>
```

### StressTimeline
```jsx
<StressTimeline
  events={[
    { id: 1, date: '2024-01-15', type: 'string', severity: 'string' }
  ]}
/>
```

## Common CSS Classes

```css
.status-card           /* Stress indicator card */
.status-indicator      /* Colored dot indicator */
.section-title         /* Section heading */
.stress-timeline       /* Timeline container */
.timeline-item         /* Single timeline event */
.dashboard-header      /* Header with gradient */
.dashboard-section     /* Content section */
.error-message         /* Error alert */
.success               /* Success alert */
.empty-state           /* Empty state message */
.container             /* Responsive wrapper */
```

## Development Workflow

1. **Start Dev Server**: `npm run dev`
2. **Edit Files**: Changes auto-reload (HMR)
3. **Check Browser**: http://localhost:5173
4. **Debug**: Press F12 for DevTools
5. **Build**: `npm run build` when ready

## Authentication Context

```jsx
const { user, loading, error, isAuthenticated, logout } = useContext(AuthContext)

// Login
await login(phone, otp)

// Logout
logout()
```

## CSS Architecture

- **index.css** - Global variables, resets, form elements
- **auth.css** - Login/Signup page specific styles
- **dashboard.css** - Dashboard component styles
- **Pattern**: All components use CSS classes (no inline styles)

## Responsive Breakpoints

```css
/* Mobile (default) */
0px - 599px

/* Tablet */
600px - 1023px
@media (min-width: 600px) { ... }

/* Desktop */
1024px+
@media (min-width: 1024px) { ... }
```

## Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| White screen on load | Check DevTools console, verify AuthContext import |
| Styles not applying | Check CSS class name, verify import in page component |
| HMR not working | Restart `npm run dev` |
| Button styles broken | Verify FormButton import and props |
| Timeline not showing | Check events array format and import |

## Performance Targets

- First Paint: ~500ms
- Time to Interactive: ~1.5s
- Bundle (gzip): ~45KB

## Next: Firebase Integration

1. Update `AuthContext.jsx` to import Firebase
2. Uncomment TODO markers in `Login.jsx` (lines 60, 85)
3. Uncomment TODO markers in `Signup.jsx`
4. Test authentication flow
5. Deploy with Firebase enabled

---

**Last Updated**: Session 10 - Project Cleanup
**Version**: 1.0.0 Clean Base
