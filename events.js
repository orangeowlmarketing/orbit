/*
  Orange Owl curated B2B event list
  ------------------------------------------------------------
  Maintained by Orange Owl Marketing. Edit this file to add, update or remove events.

  status:
    "confirmed" – dates published by the organiser (source links to the organiser)
    "reported"  – dates seen on third-party listings; confirm with the organiser
    "tba"       – 2027 dates not announced; `month` is the expected month based on past editions
  niches:   saas | fintech | edtech | marketing | enterprise
  audience: founders | marketing | sales | cxo | finance | investors | education
  region:   US | India
  take:     Orange Owl's one-line view — make this yours.
  verified: date the listing was last checked against its source.
*/
window.OO_EVENTS = [
  // ---------------- United States ----------------
  { id:'saastr-2027', name:'SaaStr AI Annual 2027', start:'2027-05-11', end:'2027-05-12', status:'confirmed',
    city:'San Mateo, CA (SF Bay Area)', region:'US', venue:'San Mateo County Event Center',
    niches:['saas'], audience:['founders','sales','marketing','investors'], size:'10,000+',
    take:'The biggest room of B2B SaaS founders, revenue leaders and VCs. Book meetings weeks ahead.',
    source:'https://www.saastr.com/22-reasons-to-sponsor-saastr-ai-2027-900-qualified-leads-is-just-one-of-them/', verified:'2026-12-08' },

  { id:'b2bmx-2027', name:'B2B Marketing Exchange (B2BMX) 2027', start:'2027-02-22', end:'2027-02-24', status:'confirmed',
    city:'Carlsbad, CA', region:'US', venue:'Omni La Costa Resort & Spa',
    niches:['marketing','saas'], audience:['marketing'], size:'1,000+',
    take:'Practitioner-heavy B2B marketing crowd: demand gen, ABM and marketing ops leaders.',
    source:'https://b2bmarketing.exchange/why-attend/', verified:'2026-12-08' },

  { id:'forrester-b2b-2027', name:'Forrester B2B Summit North America 2027', start:'2027-05-02', end:'2027-05-05', status:'reported',
    city:'Phoenix, AZ', region:'US', venue:'Phoenix Convention Center',
    niches:['marketing','saas','enterprise'], audience:['marketing','sales','cxo'],
    take:'Marketing, product and revenue leaders from larger B2B companies. Forrester pages list both May 2–4 and May 3–5, so confirm before booking.',
    source:'https://www.forrester.com/event/b2b-summit-north-america/', verified:'2026-12-08' },

  { id:'gartner-mktg-2027', name:'Gartner Marketing Symposium/Xpo 2027', start:'2027-06-07', end:'2027-06-09', status:'confirmed',
    city:'Denver, CO', region:'US', venue:'Gaylord Rockies Resort & Convention Center',
    niches:['marketing','enterprise'], audience:['marketing','cxo'],
    take:'CMO-level audience from large enterprises. Expensive passes; best if you sell to enterprise marketing.',
    source:'https://www.gartner.com/en/conferences/na/marketing-symposium-us/conference-resources/save-the-date', verified:'2026-12-08' },

  { id:'unbound-2027', name:'HubSpot UNBOUND 2027 (formerly INBOUND)', start:'2027-09-08', end:'2027-09-10', status:'reported',
    city:'Boston, MA', region:'US', venue:'Boston',
    niches:['marketing','saas'], audience:['marketing','sales','founders'], size:'10,000+',
    take:'Huge SMB and mid-market go-to-market crowd. Strong if you sell to HubSpot users or agencies.',
    source:'https://cxtoday.com/events/hubspot-unbound-2027', verified:'2026-12-08' },

  { id:'dreamforce-2027', name:'Dreamforce 2027', start:'2027-09-21', end:'2027-09-23', status:'confirmed',
    city:'San Francisco, CA', region:'US', venue:'Moscone Center',
    niches:['saas','enterprise','marketing'], audience:['sales','marketing','cxo'],
    take:'Enormous Salesforce ecosystem event. Side events and dinners often beat the main floor for pipeline.',
    source:'https://www.salesforce.com/dreamforce/faq/', verified:'2026-12-08' },

  { id:'fintech-meetup-2027', name:'Fintech Meetup 2027', start:'2027-02-22', end:'2027-02-24', status:'confirmed',
    city:'Las Vegas, NV', region:'US', venue:'The Venetian',
    niches:['fintech'], audience:['finance','founders','investors'], size:'5,000+',
    take:'Built around pre-booked, double opt-in 1:1 meetings between fintechs, banks, credit unions and investors.',
    source:'https://www.fintechmeetup.com/page/hotel-travel-info', verified:'2026-12-08' },

  { id:'finovate-spring-2027', name:'FinovateSpring 2027', start:'2027-05-03', end:'2027-05-05', status:'confirmed',
    city:'San Diego, CA', region:'US', venue:'Gaylord Pacific Resort & Convention Center',
    niches:['fintech'], audience:['finance','cxo','investors'], size:'1,200+',
    take:'Senior bank and credit-union buyers watching live 7-minute demos. Smaller, high-seniority room.',
    source:'https://finovate.com/finovatespring-2027-is-live-new-venue-same-finovate-experience/', verified:'2026-12-08' },

  { id:'finovate-fall-2027', name:'FinovateFall 2027', start:'2027-09-13', end:'2027-09-15', status:'reported',
    city:'New York, NY', region:'US', venue:'Marriott Marquis Times Square',
    niches:['fintech'], audience:['finance','cxo','investors'],
    take:'East-coast edition of Finovate’s demo format. Dates from third-party listings; confirm with Informa.',
    source:'https://startupstash.com/conferences/fintech/', verified:'2026-12-08' },

  { id:'money2020-usa-2027', name:'Money20/20 USA 2027', start:'2027-10-19', end:'2027-10-21', status:'confirmed',
    city:'Las Vegas, NV', region:'US', venue:'Las Vegas Convention Center & Resorts World',
    niches:['fintech'], audience:['finance','cxo','founders','investors'], size:'11,000+',
    take:'The big US payments and fintech show, in a new venue for 2027. Pre-book meetings or you will drown.',
    source:'https://us.money2020.com/money2020-new-home', verified:'2026-12-08' },

  { id:'asugsv-2027', name:'ASU+GSV Summit 2027', start:'2027-04-04', end:'2027-04-07', status:'confirmed',
    city:'San Diego, CA', region:'US', venue:'Manchester Grand Hyatt',
    niches:['edtech'], audience:['education','founders','investors'], size:'7,000+',
    take:'The main US gathering for edtech founders, investors and education buyers.',
    source:'https://asugsvsummit.com/onsite-faq', verified:'2026-12-08' },

  // ---------------- India ----------------
  { id:'ntlf-2027', name:'nasscom Technology & Leadership Forum (NTLF) 2027', start:'2027-02-24', end:'2027-02-25', status:'reported',
    city:'Mumbai', region:'India', venue:'Fairmont Mumbai',
    niches:['enterprise','saas'], audience:['cxo','founders'],
    take:'India’s senior tech and IT-services leadership crowd. Good for enterprise and GCC buyers.',
    source:'https://ecorpit.com/nasscom-ntlf-2027-india-it-ai-services/', verified:'2026-12-08' },

  { id:'gff-2027', name:'Global Fintech Fest (GFF) 2027', start:'2027-08-31', end:'2027-09-03', status:'confirmed',
    city:'Mumbai', region:'India', venue:'Jio World Centre & Trident BKC',
    niches:['fintech'], audience:['finance','founders','cxo','investors'],
    take:'India’s flagship fintech event, organised by PCI, NPCI and FCC. Huge footfall, so target accounts carefully.',
    source:'https://www.globalfintechfest.com/', verified:'2026-12-08' },

  { id:'saasboomi-2027', name:'SaaSBoomi / AIBoomi Annual 2027', month:'2027-03', status:'tba',
    city:'Chennai (2026 edition)', region:'India',
    niches:['saas'], audience:['founders','sales','marketing','investors'],
    take:'India’s founder-curated SaaS conference. The 2026 edition ran 18–20 March in Chennai.',
    source:'https://saaslinks.net/blog/saas-conferences-2027', verified:'2026-12-08' },

  { id:'techsparks-2027', name:'TechSparks 2027 (YourStory)', month:'2027-10', status:'tba',
    city:'Bengaluru', region:'India',
    niches:['saas','fintech','edtech'], audience:['founders','investors','cxo'],
    take:'YourStory’s flagship startup-tech summit. The 2026 edition ran 13–15 October in Bengaluru.',
    source:'https://yourstory.com/2026/06/techsparks-2026-bengaluru-new-tech-order-entrepreneurs-startup-ecosystem', verified:'2026-12-08' },

  { id:'bts-2027', name:'Bengaluru Tech Summit 2027', month:'2027-11', status:'tba',
    city:'Bengaluru', region:'India', venue:'BIEC (2026 edition)',
    niches:['enterprise','saas','fintech'], audience:['cxo','founders','investors'],
    take:'Government of Karnataka’s large tech expo. The 2026 edition ran 17–19 November at BIEC.',
    source:'https://www.beri.net/events/bengaluru-tech-summit-2027', verified:'2026-12-08' },
];
