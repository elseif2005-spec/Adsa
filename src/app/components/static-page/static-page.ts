import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-static-page',
  imports: [RouterLink],
  templateUrl: './static-page.html',
  styleUrl: './static-page.css',
})
export class StaticPage {
  private route = inject(ActivatedRoute);

  pages: Record<string, { title: string; text: string }> = {
    about: {
      title: 'من نحن',
      text: 'عدسة مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك فيها أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.',
    },
    terms: {
      title: 'شروط الخدمة',
      text: 'باستخدامك لموقع عدسة فإنك توافق على استخدام المحتوى للأغراض الشخصية والتعليمية فقط.',
    },
    privacy: {
      title: 'سياسة الخصوصية',
      text: 'نحترم خصوصيتك ولا نشارك بياناتك مع أي طرف ثالث.',
    },
  };

  page = this.pages[this.route.snapshot.data['page']];
}
