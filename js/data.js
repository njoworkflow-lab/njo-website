// All copy comes from the team's "NJO Website Revisions" document and the cases deck. [TBC] marks what the document itself leaves open.
window.NJO = {
  pains: [
    "THERE'S NO SYSTEM", "EVERYTHING FALLS ON ME", "LEADS, BUT NO SALES", "THE BUDGET DISAPPEARS INTO THIN AIR",
    "SALES HAVE HIT A CEILING", "CUSTOMERS NEVER RETURN", "MARKETPLACES EAT OUR MARGINS", "NOBODY KNOWS WHO WE ARE",
    "COMPETITORS UNDERCUT US", "FIVE CONTRACTORS, ZERO ACCOUNTABILITY", "THE AGENCY REPORTS ON REACH",
    "OUR STRATEGY IS SITTING IN A FOLDER", "WE WANT TO EXPORT, BUT WE'RE AFRAID", "WE START FROM SCRATCH EVERY MONTH",
    "WE'RE ADVERTISING, BUT NOT SELLING", "EVERYONE LOOKS THE SAME"
  ],
  services: [
    { n: '01', word: 'STRATEGY', title: 'Strategy and analytics', line: 'Michelangelo started with sketches. We start with numbers.',
      points: ['Size up your market', 'Analyze your competitors', 'Find out why customers buy from you, and why they don\'t', 'Create a plan and implement it ourselves'],
      proof: 'Givrex has been with us for 10 years, and has grown by 25% every year for all 10 years.', img: 'media/svc-1.webp' },
    { n: '02', word: 'PRODUCT', title: 'Product and innovation', line: 'Da Vinci designed a helicopter 400 years before the first flight. We bring products to market faster.',
      points: ['Identify unmet customer needs', 'Develop a product or a new product line', 'Test ideas before they cost you money', 'Bring products to market'],
      proof: 'Edita biscuits: from a blank sheet to 6% market share in 3 years.', img: 'media/svc-2.webp' },
    { n: '03', word: 'BRANDING', title: 'Branding and design', line: 'The Mona Lisa is recognized by her smile. Your brand should be recognized on the shelf.',
      points: ['Create a brand name', 'Design a visual identity', 'Create packaging that sells', 'Design retail stores'],
      proof: 'After rebranding, Abu Auf saw a 70% increase in market share and grew to 400+ stores.', img: 'media/svc-3.webp' },
    { n: '04', word: 'PRODUCTION', title: 'Creative and media production', line: 'Frescoes used to take years to paint. We shoot a video while your competitors are still approving the brief.',
      points: ['Develop the creative idea and campaign', 'Shoot video and photography', 'Work in the studio, on location and with AI', 'Create content people watch all the way through'],
      proof: '10+ years of production: videos for Sting, Juhayna, FOGG, Oniro and Abu Auf.', img: 'media/svc-4.webp' },
    { n: '05', word: 'DIGITAL', title: 'Digital and promotion', line: 'Patrons used to wait years for a painting. Your customers won\'t wait a second.',
      points: ['Manage social media and content', 'Run advertising across all channels', 'Launch products on marketplaces', 'Measure what actually generated revenue'],
      proof: 'WD-40: every $1 spent on advertising generates $100 in sales.', img: 'media/svc-5.webp' }
  ],
  figures: [
    { v: '2016', l: 'IN BUSINESS SINCE' }, { v: '7', l: 'OFFICES' }, { v: '22', l: 'COUNTRIES' }, { v: '5', l: 'CONTINENTS' },
    { v: '700+', l: 'PROJECTS' }, { v: '$5.25B+', l: 'IN CLIENT SALES' }, { v: '$7M+', l: 'AD BUDGETS MANAGED' }, { v: '34', l: 'INDUSTRIES' }
  ],
  offices: [['Cairo', 'Africa/Cairo'], ['Dubai', 'Asia/Dubai'], ['Doha', 'Asia/Qatar'], ['Riyadh', 'Asia/Riyadh'], ['Lomé', 'Africa/Lome'], ['Tbilisi', 'Asia/Tbilisi'], ['Moscow', 'Europe/Moscow']],
  industries: [
    { k: 'food', t: 'Food & beverages', s: 'From a blank sheet to a place on every shelf.' },
    { k: 'auto', t: 'Automotive & chemicals', s: 'Dealer networks and wholesale, built to sell.' },
    { k: 'beauty', t: 'Beauty, health & fitness', s: 'From a young brand to its own stores.' },
    { k: 'fashion', t: 'Fashion', s: 'A local brand that became an export brand.' },
    { k: 'retail', t: 'Retail', s: 'Store networks at scale.' },
    { k: 'machinery', t: 'Industry & machinery', s: 'One dealer model across three countries.' },
    { k: 'logistics', t: 'Logistics', s: 'Trust, across six countries.' },
    { k: 'tourism', t: 'Tourism', s: 'More visitors for a whole country.' },
    { k: 'banking', t: 'Banking & finance', s: 'An idea that became a bank\'s commercial.' }
  ],
  tools: [
    { k: 'strategy', t: 'Strategy and analytics' }, { k: 'branding', t: 'Branding and packaging' }, { k: 'performance', t: 'Traffic and performance marketing' },
    { k: 'exhibitions', t: 'Exhibitions and materials' }, { k: 'events', t: 'Events and activations' }, { k: 'collabs', t: 'Collaborations' }, { k: 'production', t: 'Media production' }
  ],
  objectives: [
    { k: 'return', t: 'Maximize the return on marketing' }, { k: 'export', t: 'Enter export markets' }, { k: 'dealers', t: 'Build a dealer and wholesale network' },
    { k: 'refresh', t: 'Refresh the brand' }, { k: 'launch', t: 'Launch a brand from scratch' }, { k: 'scale', t: 'Scale retail and store networks' },
    { k: 'tourists', t: 'Attract tourists' }, { k: 'commercial', t: 'Produce a turnkey commercial' }
  ],
  cases: [
    { id: 'crystal', name: 'Crystal', ind: 'auto', tools: ['branding', 'exhibitions'], obj: ['return', 'dealers'], meta: 'Car care products and accessories · 10+ Middle Eastern countries · with us for 3 years',
      head: 'Fivefold growth in both dealers and sales', short: '$200 in sales per $1 of advertising',
      m: [['$200', 'in sales per $1 spent on advertising'], ['≈ $21M', 'in annual sales'], ['0.5%', 'marketing spend'], ['×5', 'dealers and sales']],
      ch: 'A factory in China, 50+ products and not a single package tailored to local customers.', did: 'Adapted the product range and packaging, designed exhibition stands and dealer materials.', link: 'https://crystalrtc.com/', img: 1, logo: 'crystal' },
    { id: 'kandeel', name: 'Kandeel Global', ind: 'auto', tools: ['exhibitions'], obj: ['return', 'dealers'], meta: 'Automotive chemicals, cosmetics and household chemicals · with us for 7 years',
      head: '≈ $400 million in annual sales with marketing spend of 0.5–1.5% of revenue', short: '≈ $400M in annual sales',
      m: [['≈ $400M', 'in annual sales'], ['$67–200', 'in sales per $1 spent on marketing'], ['0.5–1.5%', 'marketing spend'], ['100–200K', 'wholesale contacts in the database']],
      ch: 'A portfolio of brands ranging from automotive chemicals to cosmetics, with no unified system.', did: 'Established a unified marketing system focused on wholesale, including wholesaler loyalty, seminars, exhibitions and branded vehicles. We develop and localize products and packaging, and launched contract packaging operations.', link: 'https://kandeelglobal.com/', img: 2, logo: 'kandeel' },
    { id: 'wd40', name: 'WD-40', ind: 'auto', tools: ['performance'], obj: ['return'], meta: 'Technical maintenance and repair products · MENA · with us for 4 years',
      head: '$1 spent on marketing → $100 in sales', short: '$1 in marketing, $100 in sales',
      m: [['$100', 'in sales per $1 spent on marketing'], ['≈ $6M', 'in annual sales'], ['1%', 'marketing spend']],
      ch: 'Everyone knows the brand; we needed to make it the more frequent choice.', did: 'A comprehensive digital package for MENA: content, campaigns and sales support.', link: 'https://wd40.com.eg/', img: 3, logo: 'wd40' },
    { id: 'bison', name: 'Bison', ind: 'auto', tools: ['performance'], obj: ['return', 'dealers'], meta: 'Adhesives and sealants · MENA · with us for 4 years',
      head: '$75–100 in sales per $1 spent on marketing', short: '$75–100 in sales per $1 of marketing',
      m: [['$75–100', 'in sales per $1 spent on marketing'], ['≈ $3–4M', 'in annual sales'], ['1–1.3%', 'marketing spend']],
      ch: 'A European brand in a market where every shop counter has its own ‘strongest glue’.', did: 'Content, campaigns, product communications and distribution support.', link: 'https://www.bison.net/', img: 4, logo: 'bison' },
    { id: 'bausch', name: 'Bausch + Lomb', ind: 'beauty', tools: ['performance', 'events'], obj: ['return'], meta: 'Ophthalmology and contact lenses · MENA · with us for 4 years',
      head: '50–60× in digital, 15–20× across all marketing', short: '50–60× in digital',
      m: [['50–60×', 'in digital'], ['15–20×', 'across all marketing'], ['≈ $6M', 'in regional sales']],
      ch: 'Ophthalmologists sell contact lenses, not banners.', did: 'We work on both sides. For healthcare professionals: a specialist database, conferences and exhibitions. For consumers: digital marketing across MENA.', link: 'https://bauschegypt.com/', img: 5, logo: 'bausch' },
    { id: 'caterpillar', name: 'Caterpillar', ind: 'machinery', tools: ['events'], obj: ['export', 'dealers'], meta: 'Heavy equipment · UAE, Kuwait, Bahrain',
      head: 'One dealer model across three Gulf countries', short: 'One dealer model, three Gulf countries',
      m: [['1', 'dealer model'], ['3', 'GCC markets'], ['190', 'countries in the brand\'s dealer network']],
      ch: 'Three markets, three sets of rules and one brand that must remain consistent.', did: 'Localized B2B communications, developed a dealer network strategy and distribution chain, and implemented the launch program.', link: 'https://www.caterpillar.com/', img: 6, logo: 'caterpillar' },
    { id: 'servex', name: 'Servex', ind: 'logistics', tools: ['performance', 'exhibitions'], obj: ['return'], meta: 'International logistics · Qatar, UAE, Türkiye, China, Egypt, KSA · with us for 3 years',
      head: '1,000,000 deliveries and ≈ $200 million in annual revenue', short: '1,000,000 deliveries a year',
      m: [['1M', 'international deliveries a year'], ['≈ $200M', 'in annual revenue'], ['$25', 'in revenue per $1 spent on marketing'], ['6', 'countries']],
      ch: 'In logistics, customers choose the provider they trust with their cargo.', did: 'A unified marketing system across six countries: B2B and B2C strategy, exhibitions, vehicle branding, PR and digital marketing.', link: 'https://servex.com.eg/', img: 7, logo: 'servex' },
    { id: 'abuauf', name: 'Abu Auf', ind: 'food', tools: ['branding', 'events', 'production'], obj: ['refresh', 'scale', 'commercial'], meta: 'Coffee, nuts and snacks · Agthia Group · with us for 6 years',
      head: 'Rebranding → 70% increase in market share → 400+ stores', short: '+70% market share, 400+ stores',
      m: [['+70%', 'market share after rebranding'], ['400+', 'stores'], ['64%', 'average annual revenue growth over 2 years']],
      ch: 'A strong product in outdated packaging.', did: 'Comprehensive rebranding: logo and visual identity system, packaging, store design, social media, videos and the Scan & Win activation at Ski Egypt.', link: 'https://abuauf.com/', img: 8, logo: 'abuauf' },
    { id: 'oniro', name: 'Oniro (Edita)', ind: 'food', tools: ['branding', 'events', 'collabs', 'production'], obj: ['export', 'launch', 'commercial'], meta: 'Biscuits and snacks · Egypt and 4 export markets · with us for 4 years',
      head: 'From a blank sheet to 6% market share in three years', short: 'From a blank sheet to 6% market share',
      m: [['6%', 'market share in three years'], ['$20M', 'in exports'], ['4', 'markets: KSA, UAE, Libya, Syria']],
      ch: 'Launch a brand from scratch.', did: 'Naming, packaging, product development, sponsorship of Zamalek SC with a video and a Player of the Month award, billboards, influencers and digital marketing.', link: 'https://www.edita.com.eg/our-brands/oniro/', img: 9, logo: 'oniro' },
    { id: 'avanti', name: 'Avanti', ind: 'food', tools: ['strategy', 'branding', 'performance'], obj: ['return'], meta: 'Cheese · with us for 3 years',
      head: '15% of the sliced cheese market', short: '15% of the sliced cheese market',
      m: [['15%', 'of the sliced cheese market'], ['6%', 'of the packaged cheese market'], ['≈ $10M', 'in annual sales'], ['$25', 'in sales per $1 spent on marketing']],
      ch: 'A category where consumers make their choice in three seconds at the refrigerated display.', did: 'An annual B2B and B2C strategy, packaging, product development, consumer research and a three-year product line development plan.', link: 'https://avantiegypt.com/', img: 10, logo: 'avanti' },
    { id: 'palma', name: 'Palma', ind: 'fashion', tools: ['strategy', 'branding'], obj: ['export'], meta: 'Clothing and accessories · with us for 7 years',
      head: 'A local brand became an export brand: 15 countries, $30 million', short: '15 countries, $30M in exports',
      m: [['15', 'countries'], ['$30M', 'in exports'], ['20%', 'of the Egyptian market']],
      ch: 'Take a domestic brand international.', did: 'Marketing strategy, market and competitor research, regional localization, packaging and digital marketing.', link: 'https://getpalma.com/', img: 11, logo: 'palma' },
    { id: 'givrex', name: 'Givrex', ind: 'food', tools: ['strategy', 'performance', 'exhibitions'], obj: ['return', 'export'], meta: 'Frozen vegetables and fruit · established in 1978 · with us for 10 years',
      head: '25% growth per year. Ten years in a row', short: '+25% a year, ten years in a row',
      m: [['+25%', 'growth per year, ten years in a row'], ['≈ $8M', 'in annual sales'], ['$20', 'in sales per $1 spent on marketing']],
      ch: 'Exports and international positioning.', did: 'Market research in France, Portugal, Belgium and Germany, campaigns with the UN, exhibitions and retail sales support.', link: 'https://givrex.com/', img: 12, logo: 'givrex' },
    { id: 'sien', name: 'SIEN Group', ind: 'auto', tools: ['strategy'], obj: ['export'], meta: 'Industrial and household chemicals · Africa and the Gulf countries · with us for 3 years',
      head: '$50 million in export sales', short: '$50M in export sales',
      m: [['$50M', 'in export sales'], ['Africa + GCC', 'export markets']],
      ch: 'Prepare the group\'s brand portfolio for international expansion.', did: 'Marketing strategy, market research, competitor monitoring, localization, positioning and packaging.', link: 'https://siengroup.com/', img: 13, logo: 'sien' },
    { id: 'bubblzz', name: 'Bubblzz', ind: 'beauty', tools: ['strategy', 'branding', 'performance', 'events'], obj: ['return', 'scale'], meta: 'Bath and body products · Egypt, KSA, Qatar, UAE · with us for 4 years',
      head: 'From a young brand to a network of 10+ stores', short: 'From a young brand to 10+ stores',
      m: [['10+', 'own stores'], ['≈ $4M', 'in annual revenue'], ['$26.7', 'in revenue per $1 spent on marketing'], ['3.75%', 'marketing spend']],
      ch: 'A strong product without its own retail network.', did: 'Marketing and PR strategy, packaging, store design, analytics and activations: a food truck on the beach and a Black Friday ‘2 + 1’ promotion.', link: 'https://bubblzzeg.com/', img: 14, logo: 'bubblzz' },
    { id: 'imotion', name: 'i-motion EMS', ind: 'beauty', tools: [], obj: ['scale'], meta: 'EMS equipment · Spain · 75+ countries · with us for 10 years',
      head: '30+ studios operate using our model', short: '30+ studios on our model',
      m: [['30+', 'studios operate using our model'], ['75+', 'countries'], ['10', 'years with us']],
      ch: 'Scale the brand\'s studio network.', did: 'As the official marketing partner: strategy, media production, pricing, interior design, service and sales management, and team training.', link: 'https://imotion-ems.com/', img: 15, logo: 'imotion' },
    { id: 'visitgeorgia', name: 'Visit Georgia', ind: 'tourism', tools: [], obj: ['tourists'], meta: 'Tourism · Georgia',
      head: '1 million+ additional tourists', short: '1 million+ additional tourists', m: [['1M+', 'additional tourists']],
      ch: 'Attract more tourists to Georgia.', did: '[TBC]', link: '', img: 0, logo: '' },
    { id: 'mansour', name: 'Mansour Group', ind: 'retail', tools: [], obj: ['scale'], meta: 'Fresh Food Market and Metro Hyper · Grocery retail',
      head: '229 stores in the network', short: '229 stores in the network', m: [['229', 'stores in the network']],
      ch: '[TBC]', did: '[TBC]', link: '', img: 0, logo: '' },
    { id: 'juhayna', name: 'Juhayna', ind: 'food', tools: ['production'], obj: ['commercial'], meta: 'Dairy products and beverages',
      head: 'The first entirely AI-generated advertisement in the F&B category', short: 'The first entirely AI-generated ad in F&B', m: [],
      ch: 'A commercial for Juhayna cooking cream.', did: 'From concept to finished video, entirely using AI.', link: '', img: 0, logo: 'juhayna' },
    { id: 'sting', name: 'Sting', ind: 'food', tools: ['production'], obj: ['commercial'], meta: 'Energy drinks',
      head: '2 end-to-end video productions', short: '2 end-to-end video productions', m: [['2', 'end-to-end video productions']],
      ch: 'Commercial videos for Ramadan and for the Sting Power product line.', did: 'Concept, script and end-to-end filming.', link: 'https://www.youtube.com/watch?v=s8kdkZFUDyA', img: 0, logo: 'sting' },
    { id: 'nbe', name: 'National Bank of Egypt', ind: 'banking', tools: ['production'], obj: ['commercial'], meta: 'Banking',
      head: 'A video based on NJO\'s concept', short: 'A video based on our concept', m: [],
      ch: 'A bank commercial.', did: 'Developed the concept; our partners handled the filming.', link: 'https://www.youtube.com/watch?v=cBiHnj0inVk', img: 0, logo: '' },
    { id: 'fogg', name: 'FOGG', ind: 'beauty', tools: ['production'], obj: [], meta: 'Fragrances',
      head: 'A commercial for FOGG', short: 'A commercial', m: [],
      ch: '[TBC]', did: 'Filmed a commercial [TBC]', link: '', img: 0, logo: 'fogg' }
  ],
  trust: {
    facts: [['5 years', 'our average partnership'], ['10 years', 'Givrex: our longest-standing client'], ['50+', 'companies with us for more than 7 years']],
    stamps: ['Authorized by FIFA', 'Meta: 1 of 62 agencies worldwide', 'Official partners: OpenAI · Runway · Midjourney · Google']
  },
  names: [
    ['Government and international organizations', 'FIFA World Cup Qatar 2022 · United Nations · UNICEF · Ministry of Interior, State of Qatar · General Authority of Customs, State of Qatar · Ministry of Public Health, State of Qatar · Suez Canal Authority · Egypt Post · Qatar Post · Qatar Charity · Qatar Fund for Development · Institut français'],
    ['Media, film, sports and tourism', 'Netflix · TEDx · Synergy Films · Egyptian Premier League · Zamalek SC · Visit Georgia'],
    ['Food and beverages', 'Juhayna Food Industries · Abu Auf (Agthia Group) · Edita Food Industries · Avanti · Givrex · Sting'],
    ['Industry, automotive and logistics', 'Caterpillar · WD-40 · Bison · Kandeel Global · Crystal · SIEN Group · Servex Global Logistics'],
    ['Retail, fashion and beauty', 'Fresh Food Market and Metro Hyper (Mansour Group) · Virgin Megastore · FOGG Mauritius · Palma · Bubblzz · Oniro'],
    ['Health and fitness', 'Bausch + Lomb · i-motion EMS · Muscle Pump']
  ],
  toolbox: [
    ['Business strategy', 'A strategy for the entire business', 'We advise business owners on the entire business: product, sales channels, pricing, team and economics. We develop a strategy with a roadmap and support its implementation until it delivers results in revenue.', 'We set our course by a compass, not by intuition.'],
    ['Analytics', 'Market data first, budget second', 'Six research areas that form the starting point for every project: market and category (TAM/SAM/SOM), competitors, consumers (U&A, CJM, JTBD), pricing and demand elasticity, channels and shelf space, and marketing economics (CAC, LTV and return on investment).', 'Eight arms, each with a tool. No guesswork.'],
    ['Branding and packaging', 'Design that sells, not design that pleases your assistant', 'From logos to packaging, across a wide range of products. Every design starts with research: shelf audits, competitor analysis, Jobs-to-be-Done and concept testing.', 'Open the box, and you\'ll never forget it.'],
    ['Traffic and performance marketing', 'We\'re not just a paid social advertising contractor', 'First comes the sales model, then the media mix. B2B or B2C, performance or reach: we activate the channels that generate revenue for your particular business. An officially certified Meta partner, one of 62 such agencies worldwide.', 'We don\'t fish for clicks. We fish for full shopping carts.'],
    ['Collaborations', 'Recommendations people trust', 'Beyond influencers: sports club sponsorships, brand ambassadors, UGC campaigns and joint activations with communities. We reach your audience through people they already trust.', 'Your audience is next.'],
    ['Events and activations', 'Events that lead to sales', 'Exhibitions, conferences and dealer network launches, with measurable conversion into orders. We also create viral activations and PR moments, but we only take on work that delivers results.', 'Even the pawns showed up. And they left with purchases.'],
    ['Exhibitions and materials', 'A stand where contracts get signed', 'Everything a business needs to meet its customers at an exhibition: from business cards and catalogs to turnkey exhibition stands. Every design serves a strategic purpose: who to attract, what to showcase and how to turn negotiations into contracts.', 'A knight on duty.'],
    ['Media production', 'Ideas, shoots, AI and real-world production', 'Concept, script, filming on location and in the studio. We use AI where it speeds up production and reduces costs without sacrificing quality. We\'ve shot videos for Sting, Juhayna, FOGG, Oniro and Abu Auf.', 'We shoot everything under one helmet.'],
    ['Websites and control panel', 'Your website and all your marketing in one dashboard', 'We develop websites with a control panel and built-in mini-CRM: enquiries, customers and sales in one window. The same dashboard provides visibility into all marketing, from content planning to cross-channel analytics.', 'All the controls are at your fingertips.'],
    ['Marketing team audit', 'Where your team drives sales and where it wastes budget', 'We audit your marketing department: roles and responsibilities, processes, contractors, budget allocation and the contribution of each task to sales. The result is an action plan: what to keep, what to strengthen and what to stop.', 'We check who\'s on duty and who\'s just on the roster.'],
    ['Marketing department management', 'One person accountable for all your marketing', 'We take charge of your marketing department: planning, assigning tasks to the team, managing contractors, overseeing the budget and reporting. One person accountable, and one number in the report: revenue.', 'The helm is in safe hands.']
  ],
  stages: [
    ['Analyze the business', 'We examine sales, channels, marketing and business economics. If the business is just starting out, we begin with market, competitor and consumer research.', 'Analysts and business consultants', 'An analytical report identifying growth opportunities'],
    ['Set goals and build a strategy', 'We agree on the company\'s goals with the business owner and develop a realistic strategy to achieve them.', 'Strategists and business consultants', 'A strategy with a roadmap'],
    ['Plan and set KPIs', 'We break the strategy down into quarterly and monthly plans, and set KPIs for each stage.', 'Strategists, marketers and project management', 'Quarterly and monthly plans with KPIs'],
    ['Assign responsibilities', 'We create a responsibility matrix for the client and agency teams: every task has an owner, a deadline and an expected outcome.', 'Project management', 'A responsibility matrix'],
    ['Implement', 'We bring in the departments needed for the project: marketing, design, media production and analytics. Everyone works to the same plan.', 'Marketers, the design department, media production and analysts', 'Active campaigns, content and materials'],
    ['Monitor and adjust', 'We hold weekly planning meetings, report regularly and track progress against KPIs. We respond quickly to market changes and adjust the plan when the numbers call for it.', 'Project management and analysts', 'Weekly status updates and regular reports']
  ],
  models: [
    { n: '00', t: 'Free tasting session', s: 'A business challenge review and draft strategy for ₽0', d: 'We review your current business challenges and prepare a draft strategy at no cost. You get to see how we think and work before making a decision.', shape: 'square' },
    { n: '01', t: 'A single task', s: 'A trial step', d: 'Packaging, a concept, research or a video. One specific project so you can evaluate the results at your own pace.', shape: 'circle' },
    { n: '02', t: 'Turnkey project', s: 'From strategy to results', d: 'A product launch, rebranding, a new market entry or an exhibition. We manage the entire project, from analysis and strategy to implementation and KPI reporting.', shape: 'triangle' },
    { n: '03', t: 'Long-term partnership', s: 'Your marketing department', d: 'We become an extension of your team or take ownership of an entire function. One person accountable, and one number in the report: revenue.', shape: 'rect' }
  ],
  principles: [
    ['Numbers', 'Before proposing ideas, we look at sales, margins and the customer journey to purchase. Intuition is useful when it\'s backed up by a report.'],
    ['Systems', 'One successful video won\'t make the difference. What will is a strategy, a quarterly plan and someone who checks actual performance against KPIs every week.'],
    ['The business as a whole', 'Marketing doesn\'t exist in isolation from inventory, pricing and the sales department. That\'s why we start with the company\'s economics, not design mockups.'],
    ['Experience', 'Behind every project are strategists, analysts, business consultants and a creative team with hands-on experience in 22 countries. We know what worked in Doha, and we understand why it won\'t work in Kazan without adaptation.'],
    ['Honesty', 'We\'ll tell you if an idea is weak, a budget won\'t pay off or a product isn\'t ready for the market. An uncomfortable conversation today is cheaper than a failed campaign tomorrow.']
  ],
  notfor: ['Those expecting growth within a month without making changes within their company.', 'Those unwilling to share their numbers and examine their business together with us.', 'Those who care more about a beautiful social media feed than the cash register.'],
  leaders: [
    ['Jalal Tarek', 'Founder & CEO', 'Former Chief Marketing Officer at five corporations, business consultant to 150+ companies and 55+ startups. MBA, University of Cambridge; PMP certification. Former marketing expert at Meta and member of the Marketing Product Development Committee.', ['15 years of experience', 'CMO at 5 corporations', '150+ companies across 15+ countries', '$3 billion in project volume']],
    ['Darina Marchenko', 'Regional Director · NJO Russia', 'Former CEO of an international IT service operating in Russia, Türkiye and Argentina. Managed 28 branches of an IT group whose assets were acquired by Yandex in a $71.5 million deal.', ['14 years of experience', '28 branches managed', '52 franchisees', '3 countries launched']]
  ],
  heads: [
    ['Strategy', 'Karim El-Masri', 'Head of Strategy', 'Positioning, growth strategy and a roadmap with KPIs.', '14 years of experience · 85+ strategic projects · 12 markets'],
    ['Analytics', 'Leila Haddad', 'Head of Analytics', 'Market, competitor and consumer research, sales analytics and analytics across all channels.', '10 years of experience · 120+ research projects · 20 industries'],
    ['Business Consulting', 'Daniel Morgan', 'Head of Business Consulting', 'Business economics, product, sales channels and pricing.', '11 years of experience · 70+ business projects · 9 international markets'],
    ['Creative and Design', 'Youssef Nassar', 'Art Director', 'Brand identity, packaging, campaigns, exhibition stands and interiors.', '8 years of experience · 150+ creative projects · 45+ brand identities'],
    ['Content', 'Sofia Laurent', 'Head of Content', 'Content strategy, social media and copy across all channels.', '6 years of experience · 60+ brands · 8 international markets'],
    ['Media Production and AI', 'Omar El-Sherif', 'Head of Production', 'Filming, video, motion graphics and AI content, from concept to finished video.', '12 years of experience · 300+ media projects · 15 industries'],
    ['Performance Marketing', 'Adam Reynolds', 'Head of Performance Marketing', 'Advertising, marketplaces, CRM and sales support.', '7 years of experience · 200+ advertising campaigns · 11 markets'],
    ['Project Management', 'Nadine Mansour', 'Head of the Project Management Office', 'Deadlines, KPIs and reporting for every project.', '8 years of experience · 100+ completed projects · 14 countries']
  ],
  films: [
    { k: 'rabbit', t: 'Pink Rabbit' }, { k: 'cheese', t: 'Grand Cheese' }, { k: 'betagran', t: 'Betagran' }
  ],
  contact: { wa: 'https://wa.me/79278828327', waText: '+7 927 882 83 27', tg: 'https://t.me/njo_manager', tgText: '@njo_manager', mail: 'darina@njobusinesssolutions.com' }
};

/* ---- 22 Dec, second pass: wording brought back to the team's document, item by item ---- */
Object.assign(window.NJO, {
  hero: {
    h: 'SALES GROWTH', sub: 'Business, technology and creative in one team, under one number in the report: revenue.',
    b1: ['Our case studies', 'View', 'Advertising generated a 200× return · 17 out of 18 clients work with us'],
    b2: ['Strategy for ₽0', 'Book now', "We'll review your business challenge and prepare a draft strategy free of charge"]
  },
  painGroups: [
    ['Chaos and lack of structure', ["There's no system — everything falls on me", "I don't know where to start", "Everything is on fire, but I don't know what's causing it", "We're doing everything at once and getting nowhere", "We're growing without a plan", 'We start from scratch every month']],
    ['Money and sales', ["We're advertising, but we're not selling", 'Our advertising budget disappears into thin air', 'Leads are getting more expensive', "We've got leads, but no sales", "We have no idea what's actually working", 'Sales have hit a ceiling', "Revenue fluctuates — we can't plan ahead"]],
    ['Customers', ['Customers come but never return', 'We rely on word of mouth', 'Everything depends on a couple of major clients', "We're not attracting new customers"]],
    ['Channels', ['Marketplaces are eating into our margins', "Retail chains won't stock our products", 'Instagram was blocked — sales fell', 'We have a website, but no enquiries', "Dealers aren't selling"]],
    ['Brand and product', ['Nobody knows who we are', 'Competitors are undercutting us', 'Everyone looks the same — customers choose on price', 'Our brand is outdated', "We launched a new product, but it didn't take off"]],
    ['Team and contractors', ['Five contractors, zero accountability', 'The agency reports on reach', 'We have a marketer, but no results', 'We hired three marketers — they all left', "There's no time to deal with marketing"]],
    ['Strategy and growth', ['Our strategy is sitting in a folder', "We want to grow, but don't know in which direction", "We want to expand into the regions, but don't know how", "We want to export, but we're afraid to take the leap"]]
  ],
  wall: [
    { v: '2016', l: ['10 years', 'in business'] },
    { v: '7', l: ['offices', 'Egypt · UAE · Qatar · Saudi Arabia · Togo · Georgia · Russia'] },
    { v: '22', l: ['countries', ''] },
    { v: '5', l: ['continents', ''] },
    { v: '700', plus: 1, l: ['projects', 'across 34 industries'] },
    { v: '5.25', pre: '$', l: ['billion+', 'in client sales'] },
    { v: '7', pre: '$', l: ['million+', 'in advertising budgets under management'] }
  ],
  countries: [
    ['Middle East', 'Saudi Arabia · UAE · Qatar · Kuwait · Oman · Jordan · Türkiye'],
    ['Africa', 'Egypt · Togo · Morocco · Libya · Ghana · Rwanda · Mauritius'],
    ['Europe', 'Russia · Georgia · France · Sweden'],
    ['North America', 'USA · Canada · Panama'],
    ['South America', 'Argentina']
  ],
  industries34: [
    ['Food and beverages', 'food manufacturing · beverage manufacturing · restaurant business · agriculture'],
    ['Commerce', 'retail · e-commerce · fashion and apparel · beauty and cosmetics'],
    ['Health', 'healthcare and medicine · pharmaceuticals · sports and fitness'],
    ['Industry and real estate', 'industrial manufacturing · automotive industry · logistics and transport · real estate · construction and development · architecture and interior design'],
    ['Technology and finance', 'artificial intelligence · IT and ERP systems · telecommunications · banking and financial services · acoustics and audio engineering'],
    ['Media, entertainment and tourism', 'media and television · film industry · music industry · entertainment industry · photography and visual content · tourism and travel · hospitality · education'],
    ['Government and society', 'government agencies and ministries · postal and customs services · NGOs and charities · international organizations']
  ],
  passport: {
    h: ["We don't publish", 'testimonials'], h2: ['We share', 'contact details'],
    p: "Anyone can write testimonials for a website. That's why we share our clients' phone numbers: call them and ask how we work.",
    validity: [['5 years', 'our average partnership duration'], ['10 years', 'Givrex: our longest-standing visa'], ['50+', 'companies have renewed their visas for more than 7 years in a row']],
    stamps: [['Authorized by FIFA', 'an authorized FIFA partner'], ['Meta', '1 of 62 agencies worldwide, a partner since 2024'], ['Official partners', 'OpenAI · Runway · Midjourney · Google']]
  },
  modelsIntro: ['Try us first. Then choose how to work with us', 'Start with a free tasting session, experience our approach, and choose how to work with us going forward.']
});
(function (N) {
  const ideal = [null, 'you need to solve a specific problem or see the agency in action.', 'you have a major task with a clear goal and deadline.', 'you need sustained, structured growth rather than one-off projects.'];
  N.models.forEach((m, i) => { m.ideal = ideal[i]; });
  N.models[0].receive = 'a review of your challenge and a draft strategy'; N.models[0].commit = 'none';
  N.models[3].d = 'We become an extension of your team or take ownership of an entire function. We work according to a strategy, quarterly and monthly plans, and KPIs. One person accountable, and one number in the report: revenue.';
  N.objectives[0].t = 'Maximize the return on every ruble spent on marketing';
  N.industries[1].t = 'Automotive, household & industrial chemicals';
  const c = id => N.cases.find(x => x.id === id);
  c('servex').short = '1,000,000 deliveries'; c('servex').m = [['1,000,000', 'deliveries'], ['≈ $200M', 'in annual revenue'], ['$25', 'in revenue per $1 spent on marketing'], ['6', 'countries']];
  c('fogg').head = 'FOGG'; c('fogg').short = 'A commercial';
  N.cases.forEach(x => { ['ch', 'did'].forEach(k => { x[k] = x[k].replace('[TBC]', '[to be confirmed]'); }); });
  N.toolbox[4][3] = 'The statue and the flamingo are already in the frame. Your audience is next.';
  N.toolbox[6][3] = 'A marble counter, pink silk and a knight on duty.';
  N.toolbox[8][3] = 'All the controls are at your fingertips, and the fish are swimming in the right direction.';
  N.toolbox[8][2] += ' Update products, prices and copy yourself, without a developer.';
})(window.NJO);

window.NJO.wallFilms = [{"k": "queen", "n": "Queen"}, {"k": "pinkrabbit", "n": "Pink Rabbit"}, {"k": "creationpole", "n": "Creation Pole"}, {"k": "berega", "n": "Другие берега"}, {"k": "katyaander", "n": "Katya Ander"}, {"k": "emra", "n": "EMRA"}, {"k": "rodanika", "n": "Rodanika"}, {"k": "aironic", "n": "Aironic"}, {"k": "tores", "n": "TORES Meat"}, {"k": "mson", "n": "MSON"}, {"k": "anutina", "n": "Anutina"}, {"k": "kavanta", "n": "KAvanta"}, {"k": "mone", "n": "MONe"}, {"k": "chelzeo", "n": "Chelzeo"}, {"k": "solomoon", "n": "Solomoon"}, {"k": "servex", "n": "Servex"}, {"k": "polone", "n": "Polone"}, {"k": "belous", "n": "Ясь Белоус"}, {"k": "firepuzzle", "n": "Fire Puzzle"}, {"k": "axefeel", "n": "Axefeel"}, {"k": "abuauf", "n": "Abu Auf"}, {"k": "betagran", "n": "Бетагран"}, {"k": "njov50", "n": "NJO Production"}, {"k": "robodate", "n": "Robodate"}, {"k": "njo", "n": "NJO Production"}, {"k": "chzeo", "n": "ЧЗЭО"}, {"k": "khardigardi", "n": "Khardi-Gardi"}, {"k": "njo11", "n": "NJO Production"}, {"k": "lvl360", "n": "Lvl 360"}, {"k": "njov26", "n": "NJO Production"}, {"k": "prettygarden", "n": "Pretty Garden"}, {"k": "njov45", "n": "NJO Production"}, {"k": "universal", "n": "Universal"}, {"k": "creso", "n": "Creso"}, {"k": "rogerbacon", "n": "Roger Bacon"}, {"k": "queen2", "n": "Queen"}, {"k": "pinkrabbit2", "n": "Pink Rabbit"}, {"k": "creationpole2", "n": "Creation Pole"}, {"k": "berega2", "n": "Другие берега"}, {"k": "katyaander2", "n": "Katya Ander"}, {"k": "emra2", "n": "EMRA"}, {"k": "rodanika2", "n": "Rodanika"}, {"k": "aironic2", "n": "Aironic"}, {"k": "tores2", "n": "TORES Meat"}, {"k": "mson2", "n": "MSON"}, {"k": "anutina2", "n": "Anutina"}, {"k": "kavanta2", "n": "KAvanta"}, {"k": "freeman", "n": "Freeman"}, {"k": "njov42", "n": "NJO Production"}, {"k": "kpop", "n": "K-Pop"}, {"k": "camapc", "n": "Camapc"}, {"k": "lutovenia", "n": "Lutovenia"}, {"k": "aisha", "n": "Aisha"}, {"k": "njo3232", "n": "NJO Production"}, {"k": "grandcheese", "n": "Grand Cheese"}, {"k": "mozhnozhe", "n": "Можно Же"}, {"k": "njov59", "n": "NJO Production"}, {"k": "njo1238", "n": "NJO Production"}, {"k": "winesby", "n": "Winesby"}, {"k": "pulseup", "n": "Pulse Up"}];
window.NJO.wallMeta = [["Orangina", "Commercial film"], ["Orangina", "Commercial film"], ["Orangina", "Commercial film"], ["ЧЗЭО", "Industrial film"], ["ЧЗЭО", "Industrial film"], ["ЧЗЭО", "Industrial film"], ["Axefeel", "Swimwear campaign"], ["Axefeel", "Swimwear campaign"], ["Axefeel", "Swimwear campaign"], ["Aisha", "3D animated spot"], ["Aisha", "3D animated spot"], ["Sarén", "Fashion film"], ["Sarén", "Fashion film"], ["Abu Auf", "Brand film"], ["Abu Auf", "Brand film"], ["Crispy", "Food commercial"], ["Crispy", "Food commercial"], ["Crispy", "Food commercial"], ["Можно Же", "Social series"], ["Можно Же", "UGC reels"], ["Axefeel", "Product film"], ["Juhayna", "Ramadan campaign"], ["Juhayna", "Ramadan campaign"], ["Juhayna", "Ramadan campaign"], ["Abu Auf", "TV spot"], ["Abu Auf", "TV spot"], ["Axefeel", "Fitness campaign"], ["Axefeel", "Fitness campaign"], ["Axefeel", "Beach campaign"], ["Axefeel", "Beach campaign"], ["Desert Run", "Sneaker launch"], ["Desert Run", "Sneaker launch"], ["Можно Же", "Street series"], ["Можно Же", "Charger spot"], ["Abu Auf", "Wealth spot"], ["Abu Auf", "Wealth spot"]];
