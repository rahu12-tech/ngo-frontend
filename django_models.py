from django.db import models

class HomeContent(models.Model):
    hero_video = models.URLField(blank=True, null=True)
    work_video = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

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