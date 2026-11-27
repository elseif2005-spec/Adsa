import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogData } from '../../services/blog-data';
import { Category, Post } from '../../models/post';
import { PostCard } from '../post-card/post-card';
import { ArabicDatePipe } from '../../pipes/arabic-date-pipe';

@Component({
  selector: 'app-blog',
  imports: [RouterLink, PostCard, ArabicDatePipe],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog implements OnInit {
  private blogData = inject(BlogData);
  private route = inject(ActivatedRoute);

  readonly pageSize = 6;

  posts = signal<Post[]>([]);
  categories = signal<Category[]>([]);

  searchText = signal('');
  selectedCategory = signal('all');
  viewMode = signal<'grid' | 'list'>('grid');
  currentPage = signal(1);

  filteredPosts = computed(() => {
    const text = this.searchText().toLowerCase();
    const category = this.selectedCategory();

    return this.posts().filter((post) => {
      const matchCategory = category === 'all' || post.category === category;
      const matchSearch =
        post.title.toLowerCase().includes(text) || post.excerpt.toLowerCase().includes(text);
      return matchCategory && matchSearch;
    });
  });

  totalPages = computed(() => Math.ceil(this.filteredPosts().length / this.pageSize));

  pagedPosts = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.filteredPosts().slice(start, start + this.pageSize);
  });

  pageNumbers = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: (number | string)[] = [];

    if (total <= 5) {
      for (let i = 1; i <= total; i++) pages.push(i);
    } else if (current <= 3) {
      pages.push(1, 2, 3, 4, '...', total);
    } else if (current >= total - 2) {
      pages.push(1, '...', total - 3, total - 2, total - 1, total);
    } else {
      pages.push(1, '...', current - 1, current, current + 1, '...', total);
    }
    return pages;
  });

  ngOnInit() {
    this.blogData.getData().subscribe((data) => {
      this.posts.set(data.posts);
      this.categories.set(data.categories);
    });

    this.route.queryParamMap.subscribe((params) => {
      this.selectedCategory.set(params.get('category') || 'all');
      this.currentPage.set(1);
    });
  }

  onSearch(event: Event) {
    this.searchText.set((event.target as HTMLInputElement).value);
    this.currentPage.set(1);
  }

  selectCategory(name: string) {
    this.selectedCategory.set(name);
    this.currentPage.set(1);
  }

  resetFilters() {
    this.searchText.set('');
    this.selectedCategory.set('all');
    this.currentPage.set(1);
  }

  goToPage(page: number | string) {
    if (typeof page !== 'number' || page < 1 || page > this.totalPages()) return;
    this.currentPage.set(page);
    document.getElementById('posts-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
