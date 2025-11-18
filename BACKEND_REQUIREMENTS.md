# Backend Requirements for NGO Project

## Database Models Required

### 1. HomeContent Model
```python
class HomeContent(models.Model):
    hero_video = models.URLField(blank=True, null=True)
    work_video = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
```

### 2. LearnMoreContent Model
```python
class LearnMoreContent(models.Model):
    title = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

class LearnMoreSection(models.Model):
    content = models.ForeignKey(LearnMoreContent, on_delete=models.CASCADE, related_name='sections')
    title = models.CharField(max_length=200)
    content_text = models.TextField()
    order = models.IntegerField(default=0)

class LearnMoreImage(models.Model):
    content = models.ForeignKey(LearnMoreContent, on_delete=models.CASCADE, related_name='images')
    image_url = models.URLField()
    order = models.IntegerField(default=0)
```

## API Endpoints Required

### Public Endpoints (No Authentication Required)

#### 1. Get Home Content
- **URL**: `GET /api/home-content/`
- **Response**:
```json
{
  "heroVideo": "https://example.com/hero-video.mp4",
  "workVideo": "https://example.com/work-video.mp4"
}
```

#### 2. Get Learn More Content
- **URL**: `GET /api/learn-more-content/`
- **Response**:
```json
{
  "title": "Learn More About Our Mission",
  "sections": [
    {
      "id": 1,
      "title": "Our Vision",
      "content": "We envision a world where poverty does not exist..."
    },
    {
      "id": 2,
      "title": "Our Impact",
      "content": "Through our various programs..."
    }
  ],
  "images": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ]
}
```

### Admin Endpoints (Authentication Required)

#### 3. Update Home Content
- **URL**: `PUT /api/admin/home-content/`
- **Headers**: `Authorization: Token <user_token>`
- **Request Body**:
```json
{
  "heroVideo": "https://example.com/new-hero-video.mp4",
  "workVideo": "https://example.com/new-work-video.mp4"
}
```

#### 4. Update Learn More Content
- **URL**: `PUT /api/admin/learn-more-content/`
- **Headers**: `Authorization: Token <user_token>`
- **Request Body**:
```json
{
  "title": "Updated Title",
  "sections": [
    {
      "title": "Section Title",
      "content": "Section content with HTML support"
    }
  ],
  "images": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ]
}
```

## Django Views Implementation

### 1. HomeContentView
```python
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

class HomeContentView(APIView):
    def get(self, request):
        try:
            content = HomeContent.objects.first()
            if content:
                return Response({
                    'heroVideo': content.hero_video,
                    'workVideo': content.work_video
                })
            return Response({'heroVideo': '', 'workVideo': ''})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
```

### 2. LearnMoreContentView
```python
class LearnMoreContentView(APIView):
    def get(self, request):
        try:
            content = LearnMoreContent.objects.prefetch_related('sections', 'images').first()
            if content:
                sections = [
                    {
                        'id': section.id,
                        'title': section.title,
                        'content': section.content_text
                    }
                    for section in content.sections.all().order_by('order')
                ]
                images = [img.image_url for img in content.images.all().order_by('order')]
                
                return Response({
                    'title': content.title,
                    'sections': sections,
                    'images': images
                })
            return Response(None)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
```

### 3. Admin Views (with authentication)
```python
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication

class AdminHomeContentView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]
    
    def put(self, request):
        try:
            content, created = HomeContent.objects.get_or_create(id=1)
            content.hero_video = request.data.get('heroVideo', '')
            content.work_video = request.data.get('workVideo', '')
            content.save()
            
            return Response({'message': 'Content updated successfully'})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class AdminLearnMoreContentView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]
    
    def put(self, request):
        try:
            content, created = LearnMoreContent.objects.get_or_create(id=1)
            content.title = request.data.get('title', '')
            content.save()
            
            # Clear existing sections and images
            content.sections.all().delete()
            content.images.all().delete()
            
            # Add new sections
            sections = request.data.get('sections', [])
            for i, section_data in enumerate(sections):
                LearnMoreSection.objects.create(
                    content=content,
                    title=section_data.get('title', ''),
                    content_text=section_data.get('content', ''),
                    order=i
                )
            
            # Add new images
            images = request.data.get('images', [])
            for i, image_url in enumerate(images):
                if image_url:  # Only add non-empty URLs
                    LearnMoreImage.objects.create(
                        content=content,
                        image_url=image_url,
                        order=i
                    )
            
            return Response({'message': 'Content updated successfully'})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
```

## URL Configuration

Add these URLs to your Django `urls.py`:

```python
from django.urls import path
from . import views

urlpatterns = [
    # ... existing URLs ...
    
    # Public endpoints
    path('api/home-content/', views.HomeContentView.as_view(), name='home-content'),
    path('api/learn-more-content/', views.LearnMoreContentView.as_view(), name='learn-more-content'),
    
    # Admin endpoints
    path('api/admin/home-content/', views.AdminHomeContentView.as_view(), name='admin-home-content'),
    path('api/admin/learn-more-content/', views.AdminLearnMoreContentView.as_view(), name='admin-learn-more-content'),
]
```

## Migration Commands

After creating the models, run:
```bash
python manage.py makemigrations
python manage.py migrate
```

## Admin Panel Access

The admin panel can be accessed at: `http://localhost:3000/front/admin`

## Features Implemented

1. **Video Integration**: 
   - Hero section video that plays when clicked
   - "How we work" video modal
   - Admin can update video URLs

2. **Learn More Page**:
   - Dynamic content from admin panel
   - Multiple sections with titles and content
   - Image support for each section
   - Responsive design with animations

3. **Admin Panel**:
   - Tab-based interface
   - Real-time content management
   - Video URL management
   - Section and image management

## Security Notes

- Admin endpoints require authentication
- Use HTTPS for video URLs in production
- Validate video URLs on the backend
- Implement proper CORS settings
- Add rate limiting for admin endpoints