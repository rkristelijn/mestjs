// catalogue D03-094, bad form. INTENTIONAL (CWE-79): string parameter trusted as URL.
import { Injectable } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Injectable()
export class LinkService {
  constructor(private s: DomSanitizer) {}
  make(url: string) {
    return this.s.bypassSecurityTrustResourceUrl(url);
  }
}
