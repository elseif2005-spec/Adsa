import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Blog } from './components/blog/blog';
import { BlogDetails } from './components/blog-details/blog-details';
import { StaticPage } from './components/static-page/static-page';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home, title: 'عدسة - عالم التصوير' },
  { path: 'blog', component: Blog, title: 'المدونة - عدسة' },
  { path: 'blog/:slug', component: BlogDetails, title: 'تفاصيل المقال - عدسة' },
  { path: 'about', component: StaticPage, data: { page: 'about' }, title: 'من نحن - عدسة' },
  { path: 'terms', component: StaticPage, data: { page: 'terms' }, title: 'شروط الخدمة - عدسة' },
  { path: 'privacy', component: StaticPage, data: { page: 'privacy' }, title: 'سياسة الخصوصية - عدسة' },
  { path: '404', component: NotFound, title: 'الصفحة غير موجودة' },
  { path: '**', component: NotFound, title: 'الصفحة غير موجودة' },
];
