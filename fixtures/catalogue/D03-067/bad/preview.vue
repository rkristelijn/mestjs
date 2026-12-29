<!-- catalogue D03-067, bad form. INTENTIONAL (CWE-79): v-html on user supplied markup. -->
<template>
  <section>
    <article
      v-html="userHtml"
    ></article>
  </section>
</template>
