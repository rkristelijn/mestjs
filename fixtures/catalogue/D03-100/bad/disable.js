// catalogue D03-100, bad form. INTENTIONAL (CWE-79): Strict Contextual Escaping disabled.
angular.module('app', []).config(function ($sceProvider) {
  $sceProvider.enabled(false);
});
