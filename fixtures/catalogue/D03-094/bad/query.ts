// catalogue D03-094, bad form. INTENTIONAL (CWE-79): query parameter reaches bypassSecurityTrustHtml.
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';

@Component({ selector: 'app-msg', template: '<div [innerHTML]="msg"></div>' })
export class MsgComponent {
  msg;
  constructor(route: ActivatedRoute, private sanitizer: DomSanitizer) {
    this.msg = this.sanitizer.bypassSecurityTrustHtml(route.snapshot.queryParams['m']);
  }
}
