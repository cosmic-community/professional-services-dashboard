# Professional Services Dashboard

![App Preview](https://imgix.cosmicjs.com/d66580a0-c6b2-11f0-bbfc-192716024506-photo-1460925895917-afdab827c52f-1763713184735.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A comprehensive React dashboard for managing professional services content including services, team members, testimonials, and case studies. Built with Next.js 16 and Cosmic CMS for seamless content management.

## Features

- **Unified Dashboard**: Manage all content types from a single, intuitive interface
- **Real-Time CRUD Operations**: Create, read, update, and delete content with instant feedback
- **Rich Content Editing**: Full HTML textarea support for formatted descriptions
- **Relationship Management**: Connect case studies with related services
- **Advanced Search & Filtering**: Quickly find and organize content
- **Responsive Design**: Works seamlessly across all devices
- **Type-Safe**: Built with TypeScript for reliability and developer experience
- **Performance Optimized**: Fast page loads with Next.js 16 App Router

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6920201cb183692bb397d4e0&clone_repository=69202174b183692bb397d50d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a content model for a company website with services, team members, testimonials, and case studies"

### Code Generation Prompt

> "Create a React dashboard that displays and manages my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **React Hook Form** - Form handling and validation

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with bucket access

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```

3. Create a `.env.local` file with your Cosmic credentials:
   ```env
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```

4. Run the development server:
   ```bash
   bun dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Cosmic SDK Examples

### Fetching Services
```typescript
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Creating a Team Member
```typescript
await cosmic.objects.insertOne({
  type: 'team-members',
  title: 'John Doe',
  metadata: {
    full_name: 'John Doe',
    job_title: 'Senior Developer',
    bio: 'Experienced developer...',
    email: 'john@company.com'
  }
})
```

### Updating a Testimonial
```typescript
await cosmic.objects.updateOne(testimonialId, {
  metadata: {
    rating: { key: '5', value: '5 Stars' }
  }
})
```

## Cosmic CMS Integration

This dashboard integrates with your Cosmic bucket to manage four content types:

- **Services**: Service offerings with descriptions, features, and pricing
- **Team Members**: Team profiles with photos, bios, and contact details
- **Testimonials**: Client feedback with ratings and photos
- **Case Studies**: Detailed project showcases with challenges, solutions, and results

All content is managed through the Cosmic SDK with proper type safety and validation.

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables

Set these in your deployment platform:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

<!-- README_END -->