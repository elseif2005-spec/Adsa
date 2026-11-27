import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  socials = [
    { name: 'twitter', url: 'https://twitter.com/adasah', icon: 'fa-brands fa-x-twitter' },
    { name: 'github', url: 'https://github.com/adasah', icon: 'fa-brands fa-github' },
    { name: 'linkedin', url: 'https://linkedin.com/company/adasah', icon: 'fa-brands fa-linkedin-in' },
    { name: 'youtube', url: 'https://youtube.com/@adasah', icon: 'fa-brands fa-youtube' },
  ];

  categories = ['إضاءة', 'بورتريه', 'مناظر طبيعية', 'تقنيات'];
}
