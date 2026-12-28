# Google Search Console verification — LOSTPROJECT

## URL-prefix property

For the property `https://madmandd.github.io/lostproject/`, the site includes two Google-provided verification methods:

1. HTML meta tag in every page's `<head>`:
   `<meta name="google-site-verification" content="zPqkdtQAnCudNmKTeI7jyfAGJVuhfWmzO4_Mu-qHxdc" />`
2. HTML verification file copied unchanged from the supplied upload:
   `googlea6080f35eff25b09.html`

After deployment, the file must be publicly reachable at:

`https://madmandd.github.io/lostproject/googlea6080f35eff25b09.html`

Do not rename the file or alter its contents. In Search Console, choose the matching URL-prefix property and click Verify using the verification method that was selected in the wizard. Google requires the meta tag to remain in the homepage head, or the verification file to remain at the specified public URL, respectively.

## DNS TXT verification string

The separately supplied value:

`google-site-verification=QY3CToziC7zsJepq-9yzF29T6v-9qPq9GyVnmK3_Ixw`

is in DNS TXT-record format, not an HTML meta-tag value. If the Search Console wizard asks for DNS verification of a Domain property, add that exact string as a TXT record at the DNS provider for the domain being verified. A GitHub Pages repository cannot publish DNS TXT records. Do not paste this whole string into the HTML `content` attribute.

## Notes

- Keep the verification meta tag and HTML file in production after ownership is verified.
- If the Search Console property is different from `https://madmandd.github.io/lostproject/`, use the exact property URL shown in Google's wizard.
- The DNS TXT string is not needed for the URL-prefix HTML-tag/HTML-file methods.
