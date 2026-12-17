TAN THEORY WEBSITE — JAVASCRIPT FILES

Put these files into your existing GitHub website repository:

  js/config.js
  js/main.js

Your supplied index.html already loads them in this order:
  <script src="js/config.js"></script>
  <script src="js/main.js"></script>

IMPORTANT CSS FILENAME CHECK:
Your index.html currently loads css/styles.css (plural: styles.css).
Save your supplied stylesheet at exactly:
  css/styles.css

The JavaScript supports:
- data-bind values such as brand, prices.signature and promo.price
- hiding empty contact fields with data-show
- phone, email and Instagram links with data-bind-href
- all booking buttons using SITE.bookingUrl
- hiding the promo section when SITE.promo.enabled is false
- replacing [data-img] gradient placeholders with configured image paths
- mobile navigation, sticky header styling and footer year

To use a real booking page, replace bookingUrl in js/config.js with the full
Square booking URL (including https://). Until then, buttons stay on #book.

To add photography, place image files in your repository (for example images/)
and enter paths such as "images/hero.jpg" in the matching SITE.images field.

The current prices, membership details, promotion terms and tanning aftercare
copy in index.html are still draft/unconfirmed content. Confirm those before
publishing the site publicly.
