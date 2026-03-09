

# First Year Dad — Milestone Tracker & Weekly Survival Guide

## Overview
A mobile-first web app for new dads to track their baby's first year milestones, get weekly tips, and capture memories. Dark-mode friendly with a masculine, earthy design palette (navy, warm tan, forest green).

## Design System
- **Colors**: Navy (#1B2A4A) primary, warm tan (#D4A574) accent, forest green (#2D5016) success, dark charcoal background
- **Typography**: Bold sans-serif (Inter or similar), large headings, clean readability
- **Layout**: Mobile-first, single-column, bottom navigation bar
- **Vibe**: Clean, minimal, no pink, no florals — built for dads

## Onboarding Flow (3 screens)
1. **Welcome splash**: App logo + "Built for dads, by dads" tagline
2. **Baby info form**: Baby's name + date of birth inputs
3. **Welcome confirmation**: "Welcome to dad mode, [Dad's name]." with CTA to enter app

After onboarding, user hits a signup/login wall to create an account (Supabase Auth). Free 30-day trial starts, then $4.99/month via Stripe.

## Authentication & Paywall
- Supabase Auth for user accounts (email + password)
- Stripe subscription: 30-day free trial, then $4.99/month
- Paywall gate after onboarding — users must subscribe to continue using the app after trial

## Home Dashboard
- Baby's name prominently displayed
- Current age shown in weeks and months (calculated from DOB)
- Animated progress bar toward first birthday with percentage
- Two large CTA cards: "View Milestones" and "This Week's Tip"
- Bottom navigation: Home, Milestones, Tips, Settings

## Milestone Feed
- List of ~20 milestones (first smile, first laugh, rolls over, sits up, crawls, first word, first step, etc.)
- Each milestone card shows:
  - Title + short description
  - Checkbox to mark complete (with date auto-recorded)
  - Button to attach a photo + write a caption (Supabase Storage)
  - Completed state: checkmark badge + photo thumbnail
- Milestones sorted: incomplete first, completed below
- "Share a Milestone" button on completed milestones

## Weekly Tip Card
- One tip per week based on baby's current age (week 1–52)
- Short, punchy, dad-coded writing style (3–5 sentences)
- 52 hardcoded tips covering the full first year
- Swipeable card UI with previous/next week navigation

## Memory Export / Share
- "Share a Milestone" generates a styled card image containing:
  - Baby's name
  - Milestone title
  - Age when completed
  - The attached photo
- Uses HTML Canvas to generate a shareable image
- Download or share via native share API

## Backend (Supabase)
- **Auth**: Email/password signup and login
- **Database tables**: profiles (baby name, DOB), milestones (completion status, date, photo URL, caption)
- **Storage**: Bucket for milestone photos
- **RLS policies**: Users can only access their own data

## Pages & Routes
- `/` — Splash/onboarding (if not onboarded)
- `/home` — Dashboard
- `/milestones` — Milestone feed
- `/milestones/:id` — Single milestone detail
- `/tips` — Weekly tip view
- `/settings` — Account & subscription management

