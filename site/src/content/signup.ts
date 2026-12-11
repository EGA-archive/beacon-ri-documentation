/**
 * The Mailchimp list behind "Get notified at release" (Admin UI). Values come
 * from the embed code Mailchimp generates for the list, as restyled by the
 * team (2026-12-02); the texts are the team's. Only the
 * form is used: Mailchimp's stylesheet, jQuery validation script and referral
 * badge are left out, so the page makes no requests to Mailchimp until someone
 * subscribes.
 */
export const SIGNUP = {
  action: "https://ega-archive.us12.list-manage.com/subscribe/post?u=4e6fe342c5cb51b0e66576efb&id=c5ee964273&f_id=001affe0f0",
  /** Mailchimp interest group: what the reader wants to receive. */
  topics: [
    { name: "group[50864][1]", value: "1", label: "Security & Critical Updates — As needed" },
    { name: "group[50864][2]", value: "2", label: "Product Updates & Releases — Up to monthly" },
  ],
  /** Mailchimp tags given to everyone who signs up here. */
  tags: "10494979,10494978",
  /** Bot trap: a hidden field real people leave empty. Mailchimp requires this exact name. */
  honeypot: "b_4e6fe342c5cb51b0e66576efb_c5ee964273",
};
