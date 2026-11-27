import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogData } from '../../services/blog-data';
import { Post } from '../../models/post';
import { ArabicDatePipe } from '../../pipes/arabic-date-pipe';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ArabicDatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private blogData = inject(BlogData);

  featuredPosts = signal<Post[]>([]);

  stats = [
    { icon: 'fa-newspaper', value: '+50', label: 'مقالة' },
    { icon: 'fa-users', value: '+10ألف', label: 'قارئ' },
    { icon: 'fa-folder-open', value: '4', label: 'تصنيفات' },
    { icon: 'fa-pen-nib', value: '6', label: 'كاتب' },
  ];

  ngOnInit() {
    this.blogData.getData().subscribe((data) => {
      this.featuredPosts.set(data.posts.filter((post) => post.featured));
    });
  }
}
