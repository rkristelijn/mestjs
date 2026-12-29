// catalogue D03-094, safe form: sanitize() used, bypass only named in a comment.
import { Injectable } from '@angular/core';
import { DomSanitizer, SecurityContext } from '@angular/platform-browser';

@Injectable()
export class LinkService {
  constructor(private s: DomSanitizer) {}
  // do not call bypassSecurityTrustUrl on user input
  make(url: string) {
    return this.s.sanitize(SecurityContext.URL, url);
  }
}
