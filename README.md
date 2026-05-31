# Memories

Memories is a premium, mobile-first event photo-sharing app. Attendees can upload photos, browse a masonry gallery, like favorite moments, copy links, download individual images, and export the gallery as a ZIP.

## Tech Stack

- React + Vite
- Tailwind CSS
- Framer Motion
- React Router
- Cloudinary unsigned uploads
- Axios
- Zustand
- React Icons
- React Hot Toast
- JSZip

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create an environment file:

```bash
cp .env.example .env
```

3. Add your Cloudinary values:

```bash
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_unsigned_upload_preset
VITE_CLOUDINARY_FOLDER=memories
```

4. Start the app:

```bash
npm run dev
```

## Cloudinary Setup

Create an unsigned upload preset in Cloudinary and restrict it to images. The app stores image metadata in localStorage for the demo:

- uploader name
- upload date
- optimized image URL
- Cloudinary `public_id`

For production, connect the same metadata shape to your backend or database so all attendees share one synchronized event gallery.

## Notes

- If Cloudinary environment variables are missing, the app shows an error toast instead of attempting upload.
- Sample attendees and gallery images are included for local testing.
- The UI supports dark mode and is optimized for phone-sized screens first.
