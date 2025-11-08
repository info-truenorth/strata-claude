# Design Version Management

This project contains **two home page designs** that you can toggle between instantly without code changes.

## Quick Toggle

### Locally
Edit `.env.local`:
```bash
VITE_HOME_VERSION=v1    # Original design (teal, modern)
VITE_HOME_VERSION=v2    # New design (olive, elegant)
```

Then restart your dev server: `npm run dev`

### On Vercel (Staging/Production)
1. Go to your Vercel project settings
2. Environment Variables
3. Add or update: `VITE_HOME_VERSION` = `v1` or `v2`
4. Redeploy (or it will automatically use the new variable on next deploy)

## Design Comparison

Visit `/design-comparison` to see both versions side-by-side with specs.

## Version Details

### V1 - Original Design
- **Colors**: Teal primary (#0D7377), Earth secondary (#C4956B), Coral accent (#FF6B35)
- **Typography**: Sans-serif (Inter)
- **Style**: Modern, gradient-heavy, dark overlays
- **Layout**: Hero with gradient backdrop, icon cards, testimonials with gradients

### V2 - New Design
- **Colors**: Olive greens (#556B4D, #8B9E7F), Light sage (#D4E4C1), Warm tan (#C9B8A3)
- **Typography**: Serif headlines (Playfair Display), Sans-serif body (Inter)
- **Style**: Elegant, minimal, generous whitespace
- **Layout**: Clean grid layout, numbered sections (01, 02, 03), side-by-side content

## File Structure

```
src/pages/
├── Home.jsx              # V1 Design
├── HomeV2.jsx            # V2 Design
└── DesignComparison.jsx  # Toggle page at /design-comparison
```

## How It Works

The `App.jsx` reads `VITE_HOME_VERSION` environment variable:
- If `v2`: Renders `HomeV2.jsx`
- If `v1` or not set: Renders `Home.jsx`

No code changes needed to switch—just update the environment variable.

## Deployment Workflow

```
Push to develop → Auto-deploys to staging
  ↓
Edit .env.local or Vercel env var to test designs
  ↓
Choose winning design
  ↓
Push to main → Auto-deploys to production with chosen design
```

## Both Versions Preserved

- Original `Home.jsx` still exists (untouched)
- New `HomeV2.jsx` is complete and standalone
- Easy to revert or maintain both if needed
