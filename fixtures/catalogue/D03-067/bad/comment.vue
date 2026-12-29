<!-- catalogue D03-067, bad form. INTENTIONAL (CWE-79): v-html binds untrusted data. -->
<template>
  <div class="comment" v-html="comment.body"></div>
</template>
