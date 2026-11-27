import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BlogData } from '../../services/blog-data';
import { Post } from '../../models/post';
import { ArabicDatePipe } from '../../pipes/arabic-date-pipe';

interface ContentBlock {
  type: 'paragraph' | 'heading';
  text: string;
  id?: string;
}

@Component({
  selector: 'app-blog-details',
  imports: [RouterLink, ArabicDatePipe],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css',
})
export class BlogDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private blogData = inject(BlogData);

  post = signal<Post | null>(null);
  blocks = signal<ContentBlock[]>([]);
  headings = signal<ContentBlock[]>([]);
  relatedPosts = signal<Post[]>([]);

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');

      this.blogData.getData().subscribe((data) => {
        const found = data.posts.find((p) => p.slug === slug);

        if (!found) {
          this.router.navigate(['/404'], { replaceUrl: true });
          return;
        }

        this.post.set(found);
        this.splitContent(found.content);

        const sameCategory = data.posts.filter((p) => p.category === found.category && p.id !== found.id);
        const others = data.posts.filter((p) => p.category !== found.category && p.id !== found.id);
        this.relatedPosts.set([...sameCategory, ...others].slice(0, 3));
      });
    });
  }

  private splitContent(content: string) {
    const blocks: ContentBlock[] = [];
    let headingIndex = 0;

    for (const part of content.split('\n\n')) {
      if (part.startsWith('## ')) {
        blocks.push({ type: 'heading', text: part.replace('## ', ''), id: 'section-' + headingIndex });
        headingIndex++;
      } else {
        blocks.push({ type: 'paragraph', text: part });
      }
    }

    this.blocks.set(blocks);
    this.headings.set(blocks.filter((b) => b.type === 'heading'));
  }
}
