TEMAN KASIH CARE SERVICES — WEBSITE V1

Files:
- index.html: bilingual support request page connected to the dedicated Cloudflare Worker.
- privacy.html: bilingual Privacy Notice draft from the previously reviewed version.

IMPORTANT BEFORE PUBLIC LAUNCH
1. The support form posts to https://temankasihcare-support.temankasihcare.workers.dev/api/support.
2. The Worker sends notifications only to temankasihcare@gmail.com. It does not send customer confirmation emails or store tickets in a ticket database.
3. Publish the files at the root of temankasihcare.com (and configure www redirect if desired). The Worker CORS allowlist already includes both https://temankasihcare.com and https://www.temankasihcare.com.
4. Test the form from the published domain using a real submission. Verify the message arrives in Gmail before announcing support as operational.
5. privacy.html remains a draft. Confirm actual data processors, data location/cross-border handling, retention, access controls, deletion procedure and final legal wording before treating it as a final privacy notice.
6. No automatic customer acknowledgement is sent.

The form fields and topic/product values have been aligned with the deployed Worker validation. The actual send path has not yet been tested because the website is not published.
