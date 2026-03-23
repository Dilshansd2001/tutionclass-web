# Tuition Class Management System

A mobile-first web application for managing tuition classes with Supabase backend.

## Features

- **Student Portal**: Join live classes, access study materials, upload payment slips
- **Admin Portal**: Verify payments, manage students, manage classes and content
- **Authentication**: Phone number + PIN login (no passwords)

## Tech Stack

- Pure HTML5, CSS3, Vanilla JavaScript (no build tools)
- Tailwind CSS (CDN)
- Alpine.js (CDN)
- SweetAlert2 (CDN)
- Phosphor Icons (CDN)
- Day.js (CDN)
- Supabase (CDN)

## Setup

### 1. Supabase Configuration

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **Project Settings > API**
3. Copy the **anon public** key
4. Open `js/supabase.js` and replace `YOUR_SUPABASE_ANON_KEY_HERE` with your key

### 2. Database Setup

The database schema is automatically created when you apply the migration. Tables included:
- `users` - Students, admins, teachers
- `classes` - Live class info
- `content` - Tutes and recordings
- `payments` - Bank slip tracking

### 3. Storage Setup

Create a storage bucket named `slips` in Supabase dashboard:
1. Go to **Storage** in your Supabase project
2. Create new bucket named `slips`
3. Set as **Public bucket**

## Running the Project

### Option 1: Live Server (Recommended)

```bash
# Install live-server globally if not installed
npm install -g live-server

# Or use any static file server
npx live-server
```

### Option 2: Direct File Open

Simply open `index.html` in a browser.

**Note**: Some features may require a local server due to CORS.

## Project Structure

```
tuition-class/
├── index.html              # Login page
├── css/
│   └── style.css          # Custom styles
├── js/
│   ├── supabase.js        # Supabase client & helpers
│   └── auth.js            # Auth utilities
├── components/
│   ├── header.html         # Header component
│   ├── sidebar.html        # Sidebar component
│   └── footer.html         # Footer component
└── pages/
    ├── student.html        # Student portal
    ├── admin.html          # Admin portal
    └── register.html      # Registration page
```

## Default Admin Account

Create manually in Supabase dashboard:

```sql
INSERT INTO users (name, phone, pin, role, payment_status)
VALUES ('Admin', '0712345678', '1234', 'admin', 'paid');
```

## Features Overview

### Student Features
- Dashboard with live class button
- View tutes and recordings
- Upload payment slips
- Payment status tracking

### Admin Features
- Slip verification queue
- Approve/reject payments
- Student directory with search
- Class management (Zoom links, live status)
- Content management (add tutes, recordings)

## CDN Libraries Used

- Tailwind CSS: `https://cdn.tailwindcss.com`
- Alpine.js: `https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js`
- SweetAlert2: `https://cdn.jsdelivr.net/npm/sweetalert2@11`
- Phosphor Icons: `https://unpkg.com/@phosphor-icons/web`
- Day.js: `https://cdn.jsdelivr.net/npm/dayjs@1/dayjs.min.js`
- Supabase: `https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`
