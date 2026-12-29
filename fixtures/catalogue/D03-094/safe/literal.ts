// catalogue D03-094, safe form: bypass applied only to a constant, no user data.
import { Component } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Component({ selector: 'app-logo', template: '<div [innerHTML]="logo"></div>' })
export class LogoComponent {
  logo = this.sanitizer.bypassSecurityTrustHtml('<b>ACME</b>');
  constructor(private sanitizer: DomSanitizer) {}
}
