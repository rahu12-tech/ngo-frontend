# Demo Data for Testing

## Sample Video URLs for Testing

You can use these sample video URLs to test the functionality:

### Hero Video (for homepage banner):
```
https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4
```

### How We Work Video:
```
https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4
```

### Alternative Video URLs:
```
https://www.w3schools.com/html/mov_bbb.mp4
https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4
```

## Sample Learn More Content

### Title:
```
Welcome to Jago - A World Where Poverty Will Not Exist
```

### Section 1:
**Title:** Our Vision
**Content:**
```html
<p>We are the largest crowdfunding platform dedicated to eliminating poverty from the world. Our vision is to create a society where every individual has access to basic necessities and opportunities for growth.</p>

<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit quas sapiente minima, maiores consectetur adipisicing elit. Through our innovative approach and community-driven initiatives, we work tirelessly to make this vision a reality.</p>
```

### Section 2:
**Title:** How We Make a Difference
**Content:**
```html
<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit quas sapiente minima, maiores consectetur adipisicing elit. Suscipit quas? Our comprehensive approach includes:</p>

<ul>
<li>Direct financial assistance to families in need</li>
<li>Educational programs for underprivileged children</li>
<li>Healthcare initiatives in rural communities</li>
<li>Skill development and employment opportunities</li>
</ul>

<p>Lorem ipsum dolor sit amet Suscipit quas sapiente minima, maiores? Every contribution, no matter how small, creates a ripple effect of positive change.</p>
```

### Section 3:
**Title:** Join Our Mission
**Content:**
```html
<p>Together, we can build a world where poverty is just a memory. Your support helps us reach more communities, touch more lives, and create lasting change.</p>

<p>Whether through donations, volunteering, or spreading awareness, every action counts in our fight against poverty.</p>
```

## Sample Image URLs

You can use these placeholder images for testing:

```
https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop
https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&h=600&fit=crop
https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=600&fit=crop
```

## Testing Instructions

1. **Start your React development server:**
   ```bash
   npm run dev
   ```

2. **Access the admin panel:**
   - Go to `http://localhost:3000/front/admin`
   - Add the sample video URLs and content

3. **Test the homepage:**
   - Go to `http://localhost:3000/`
   - Click on the hero video to play it
   - Click on "How we work" to play the work video
   - Click on "Learn more" to visit the learn more page

4. **Test the Learn More page:**
   - Go to `http://localhost:3000/front/learn-more`
   - Verify that the content displays correctly with images and text

## Backend Setup Required

To make this fully functional, you need to implement the backend endpoints as described in `BACKEND_REQUIREMENTS.md`. The key endpoints are:

- `GET /api/home-content/` - Returns video URLs
- `GET /api/learn-more-content/` - Returns learn more page content
- `PUT /api/admin/home-content/` - Updates video URLs (requires auth)
- `PUT /api/admin/learn-more-content/` - Updates learn more content (requires auth)

## Features Implemented

✅ **Homepage Video Integration:**
- Hero section with clickable video
- "How we work" button opens video modal
- Responsive video player with close functionality

✅ **Learn More Page:**
- Dynamic content from admin panel
- Multiple sections with rich text support
- Image integration for each section
- Responsive design with smooth animations

✅ **Admin Panel:**
- Tab-based interface for managing content
- Video URL management
- Rich text editor for content sections
- Image URL management
- Real-time preview capabilities

✅ **Responsive Design:**
- Mobile-friendly video player
- Responsive admin panel
- Touch-friendly controls

## Next Steps

1. Implement the backend API endpoints
2. Add user authentication for admin panel
3. Add file upload functionality for videos and images
4. Implement video validation and error handling
5. Add loading states and better error messages