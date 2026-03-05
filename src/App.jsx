import React, { useState, useMemo } from 'react';
import { 
  Search, TrendingUp, Target, Layers, Youtube, Linkedin, Twitter,
  BarChart3, Zap, Mail, DollarSign, AlertTriangle, ArrowRight,
  Globe, ShieldCheck, Menu, X, ChevronLeft, LayoutDashboard
} from 'lucide-react';

const PROSPECTS_DATA = [
  { tier: "A", score: 100, name: "Allen Hall", company: "Weather Guard / Uptime Podcast", role: "President", archetype: "Technical Consultant / SaaS", monetization_desc: "Consulting Retainers / Service Contracts", lever: "Risk Mitigation: Clipping 'Cost of Failure' for Wind Assets", yt: "https://youtube.com/@WeatherGuardLightningTech", x: "https://x.com/WGLightning", li: "https://www.linkedin.com/in/allenhall007", sector: "Renewables", subcategory: "Wind Ops", description: "Wind energy technology deep-dives covering operations, maintenance, and technical safety.", funnel: { attention: "YouTube Deep Dives & Uptime Podcast", capture: "LinkedIn Authority & Safety Case Studies", monetization: "Lightning Protection Retainers", backend: "Fleet-wide O&M Long-term Contracts", bottleneck: "High technical friction; needs visual safety hooks." }},
  { tier: "A", score: 100, name: "Collin McLelland", company: "Digital Wildcatters", role: "Founder & CEO", archetype: "Media & Sponsorship", monetization_desc: "Sponsorships / Advertising / Events", lever: "Audience Reach: Turning archives into 24/7 ad impressions.", yt: "https://youtube.com/@DigitalWildcatters", x: "https://x.com/CollinMcLelland", li: "https://www.linkedin.com/in/collinmclelland", sector: "Fossil Fuels", subcategory: "Culture", description: "Energy media house focused on culture, software, and upstream technology.", funnel: { attention: "Daily Podcasting & Energy TikTok/X", capture: "DW App & Newsletter", monetization: "B2B SaaS Sponsorships", backend: "High-Ticket Events", bottleneck: "Massive archive dying; needs short-form loops." }},
  { tier: "A", score: 100, name: "Phil Totaro", company: "IntelStor", role: "CEO", archetype: "Data & Intelligence", monetization_desc: "SaaS / Data Licensing", lever: "Data Translation: Animating market charts into 60sec insights.", yt: "https://youtube.com/@IntelStor", x: "https://x.com/IntelStor", li: "https://www.linkedin.com/in/phil-totaro", sector: "Renewables", subcategory: "Market Intel", description: "Proprietary market intelligence platform for the wind sector.", funnel: { attention: "LinkedIn Data Visualization Threads", capture: "Free Research Briefings", monetization: "Enterprise SaaS Subs", backend: "Strategic Advisory", bottleneck: "Charts too dense; needs video walkthroughs." }},
  { tier: "A", score: 100, name: "Yann Brandt", company: "SolarWakeup", role: "CEO", archetype: "Media & Sponsorship", monetization_desc: "Sponsorships / Ads", lever: "News Lifecycle: Extending daily solar news via snackable shorts.", yt: "https://youtube.com/@SolarWakeup", x: "https://x.com/YapasLdl", li: "https://www.linkedin.com/in/yannbrandt", sector: "Renewables", subcategory: "Solar", description: "The 'Morning Brew' of the solar industry.", funnel: { attention: "Daily Curated Email & Solar Pods", capture: "Solar Pro Email List", monetization: "Display Ads", backend: "M&A Advisory", bottleneck: "Text-heavy; missing LinkedIn algorithm boost." }},
  { tier: "A", score: 95, name: "David Roberts", company: "Volts (Substack)", role: "Author", archetype: "Data & Intelligence", monetization_desc: "Substack Subscriptions", lever: "Complexity Translation: Turning policy-heavy audio into grid-logic explainers.", yt: "https://youtube.com/@volts_dr", x: "https://x.com/drvolts", li: "https://www.linkedin.com/in/david-roberts", sector: "Transition", subcategory: "Policy", description: "Analysis of clean energy policy and technology.", funnel: { attention: "Weekly Podcast & Free Substack", capture: "Viral Policy Threads", monetization: "Paid Substack Tiers", backend: "Advisory", bottleneck: "Deeply technical; needs 'entry-level' visual hooks." }},
  { tier: "A", score: 90, name: "Arjun Murti", company: "Veriten", role: "Partner", archetype: "Institutional / Financier", monetization_desc: "Asset Management / Advisory", lever: "Institutional Alpha: Extracting high-signal conviction for LPs.", yt: "https://youtube.com/@arjunmurti", x: "https://x.com/ArjunNMurti", li: "https://www.linkedin.com/in/arjun-murti", sector: "Fossil Fuels", subcategory: "Finance", description: "Energy strategy for institutional investors.", funnel: { attention: "Super-Spiked Substack & Pods", capture: "Research Subscriber List", monetization: "Advisory Retainers", backend: "PE Deal Sourcing", bottleneck: "Content is 'too smart'; needs minimalist reels." }},
  { tier: "A", score: 88, name: "Craig Hemke", company: "TF Metals", role: "Founder", archetype: "Data & Intelligence", monetization_desc: "Subscriptions", lever: "Metals Alpha: Linking mining to energy math.", x: "https://x.com/TFMetals", sector: "Finance", subcategory: "Resources", description: "Resource macro expert.", funnel: { attention: "Daily Vlogs", capture: "Research Trial", monetization: "Paid Feed", backend: "HNW Strategy", bottleneck: "Long daily calls." }},
  { tier: "A", score: 87, name: "Nico Johnson", company: "SunCast", role: "Host", archetype: "Media & Sponsorship", monetization_desc: "Ads", lever: "Solar Reach: 24/7 solar vendor visibility.", li: "https://www.linkedin.com/in/nicomeo", sector: "Renewables", subcategory: "Solar", description: "SunCast Media CEO.", funnel: { attention: "SunCast Network", capture: "Solar VIP list", monetization: "Sponsorships", backend: "Advisory", bottleneck: "Fragmented reach." }},
  { tier: "A", score: 85, name: "Jeff Currie", company: "Carlyle Group", role: "CSO", archetype: "Institutional / Financier", monetization_desc: "PE Deal Flow", lever: "Macro Weight: Clipping 'Oracle' takes to drive global deal flow.", yt: "https://youtube.com/@CarlyleGroup", li: "https://www.linkedin.com/in/jeffrey-currie", sector: "Fossil Fuels", subcategory: "Macro", description: "Most influential voice in global commodity macro.", funnel: { attention: "Bloomberg/CNBC Spots", capture: "Client Portal", monetization: "PE Management Fees", backend: "Sovereign Advisory", bottleneck: "Generic media clips; needs energy-specific focus." }},
  { tier: "A", score: 85, name: "Raoul Pal", company: "Real Vision", role: "CEO", archetype: "Media & Sponsorship", monetization_desc: "Subscriptions", lever: "Everything Code: Linking Energy to the wider Financial Macro.", yt: "https://youtube.com/@RealVision", x: "https://x.com/RaoulGMI", li: "https://www.linkedin.com/in/raoulpal", sector: "Finance", subcategory: "Macro", description: "Institutional intelligence for the masses.", funnel: { attention: "Daily Briefings", capture: "Email Newsletter", monetization: "Pro Research", backend: "Private Community", bottleneck: "High-volume; needs 'Aha!' highlights." }},
  { tier: "A", score: 85, name: "Rick Rule", company: "Rule Media", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Private Placements", lever: "Resource Legend: Clipping the 'Contrarian King'.", yt: "https://youtube.com/@RuleInvestmentMedia", li: "https://www.linkedin.com/in/rick-rule", sector: "Finance", subcategory: "Resources", description: "Legendary resource and energy investor.", funnel: { attention: "Symposium & YT", capture: "Portfolio Rankings", monetization: "Placement Fees", backend: "Fund Management", bottleneck: "Long interviews; needs 'Rule-isms' in bursts." }},
  { tier: "A", score: 85, name: "Helima Croft", company: "RBC Markets", role: "Head of Strategy", archetype: "Institutional / Financier", monetization_desc: "Institutional Trading", lever: "OPEC Insider: Clipping geopolitical 'shocks' that move crude.", li: "https://www.linkedin.com/in/helima-croft-0275a53", sector: "Fossil Fuels", subcategory: "Geopolitics", description: "Former CIA, definitive voice on OPEC.", funnel: { attention: "CNBC Spots", capture: "RBC Portal", monetization: "Brokerage Volume", backend: "Sovereign Advisory", bottleneck: "Locked in broadcast; needs LinkedIn presence." }},
  { tier: "A", score: 85, name: "Peter Zeihan", company: "Zeihan Geopolitics", role: "Author", archetype: "Media & Sponsorship", monetization_desc: "Subscriptions", lever: "Geopolitical Determinism: 60sec shocks to drive sales.", yt: "https://youtube.com/@ZeihanonGeopolitics", x: "https://x.com/PeterZeihan", li: "https://www.linkedin.com/in/peterzeihan", sector: "Geopolitics", subcategory: "Macro", description: "Strategic geopolitician.", funnel: { attention: "Daily YT Vlogs", capture: "Book Audience", monetization: "Keynote Speaking", backend: "Briefings", bottleneck: "Lacks production quality; 'iPhone rant' feel." }},
  { tier: "A", score: 85, name: "Paul Rodden", company: "Hydrogen Podcast", role: "Host", archetype: "Media & Sponsorship", monetization_desc: "H2 Sponsorships", lever: "Hydrogen Dominance: Owning the H2 attention layer.", yt: "https://youtube.com/@thehydrogenpodcast", x: "https://x.com/HydrogenPodcast", li: "https://www.linkedin.com/in/paulrodden", sector: "Transition", subcategory: "Hydrogen", description: "Definitive hydrogen energy news source.", funnel: { attention: "Hydrogen Podcasting", capture: "H2 Exec List", monetization: "Vendor Sponsorships", backend: "H2 Strategy", bottleneck: "Too niche; needs education hooks." }},
  { tier: "A", score: 85, name: "Dylan Garrett", company: "Synapse", role: "Host", archetype: "Technical Consultant / SaaS", monetization_desc: "Engineering Services", lever: "Hardware Alpha: Clipping deep-tech builds to prove capability.", yt: "https://youtube.com/@synapse", li: "https://www.linkedin.com/in/dylan-garrett", sector: "Transition", subcategory: "Hardware", description: "Interviews with climate hardware engineers.", funnel: { attention: "Deep Tech Pod", capture: "Whitepapers", monetization: "Engineering Contracts", backend: "R&D Partnership", bottleneck: "High complexity; needs visual hooks." }},
  { tier: "A", score: 85, name: "Steven Oji", company: "Hyfindr", role: "Co-Founder", archetype: "Technical Consultant / SaaS", monetization_desc: "Marketplace Leads", lever: "Lead Velocity: Highlighting components to drive traffic.", yt: "https://youtube.com/@Hyfindr", li: "https://www.linkedin.com/in/steven-oji", sector: "Transition", subcategory: "Hydrogen Tech", description: "B2B Hydrogen Marketplace.", funnel: { attention: "Engineering Videos", capture: "Catalog Trials", monetization: "Lead Gen Fees", backend: "Enterprise SaaS", bottleneck: "Content is dry; needs storytelling." }},
  { tier: "A", score: 85, name: "Jay R. Young", company: "King Operating", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Asset Sales", lever: "Tax Alpha: Clipping 1031 tax shield benefits.", yt: "https://youtube.com/@jayryoung", x: "https://x.com/JayRYoungKing", li: "https://www.linkedin.com/in/jayryoung", sector: "Fossil Fuels", subcategory: "Upstream", description: "Educating investors on direct oil participation.", funnel: { attention: "YouTube Education", capture: "Investor Portal", monetization: "Working Interests", backend: "Portfolio Management", bottleneck: "High trust barrier; needs 'In-field' proof." }},
  { tier: "A", score: 84, name: "Jason Farris", company: "EnerCom", role: "CEO", archetype: "Media & Sponsorship", monetization_desc: "Events", lever: "The Room: Clipping network-access for vendors.", li: "https://www.linkedin.com/in/jason-farris", sector: "Fossil Fuels", subcategory: "Events", description: "Energy investment host.", funnel: { attention: "Conferences", capture: "Badge Sales", monetization: "Sponsorship", backend: "Advisory", bottleneck: "Event-based only." }},
  { tier: "A", score: 82, name: "Giles Parkinson", company: "RenewEconomy", role: "Editor", archetype: "Media & Sponsorship", monetization_desc: "Ads", lever: "Regional Pulse: Australian news cycle king.", li: "https://www.linkedin.com/in/giles-parkinson", sector: "Renewables", subcategory: "Media", description: "Leading Australian energy pub.", funnel: { attention: "News Stream", capture: "Newsletter", monetization: "Ad Sales", backend: "Market Events", bottleneck: "Stuck in text." }},
  { tier: "A", score: 80, name: "Tracy Shuchart", company: "Hilltower Advisors", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Trading Strategy", lever: "Geopolitical Alpha: Clipping market-timing takes.", x: "https://x.com/chigrl", li: "https://www.linkedin.com/in/tracyshuchart", sector: "Fossil Fuels", subcategory: "Trading", description: "Global commodity strategist.", funnel: { attention: "X Market Threads", capture: "Substack Feed", monetization: "Research Subs", backend: "HNW Advisory", bottleneck: "Locked in text; needs audio proof." }},
  { tier: "A", score: 80, name: "Andy Brogan", company: "EY", role: "Leader", archetype: "Technical Consultant / SaaS", monetization_desc: "Advisory", lever: "EY Enterprise: The Transition Checklist.", li: "https://www.linkedin.com/in/andy-brogan", sector: "Global", subcategory: "Consulting", description: "EY Global Energy lead.", funnel: { attention: "Reports", capture: "Webinars", monetization: "Retainers", backend: "Managed Services", bottleneck: "Corporate dry." }},
  { tier: "B", score: 75, name: "Doug Lewin", company: "Stoic Energy", role: "Founder", archetype: "Data & Intelligence", monetization_desc: "Grid Advisory", lever: "Grid Specialist: Clipping ERCOT reliability for operators.", yt: "https://youtube.com/@TexasEnergyPodcast", x: "https://x.com/douglewinenergy", li: "https://www.linkedin.com/in/douglewin", sector: "Transition", subcategory: "Grid", description: "Texas grid reliability specialist.", funnel: { attention: "Texas Podcast", capture: "Policy Briefings", monetization: "Grid Advisory", backend: "Regulatory Strategy", bottleneck: "Data is complex; needs simple visual walkthroughs." }},
  { tier: "B", score: 75, name: "Chris Keefer", company: "Decouple Media", role: "President", archetype: "Media & Sponsorship", monetization_desc: "Nuclear Sponsorships", lever: "Nuclear Momentum: Clipping pro-nuclear arguments.", yt: "https://youtube.com/@DecoupleMedia", x: "https://x.com/DrChrisKeefer", li: "https://www.linkedin.com/in/chriskeefer", sector: "Nuclear", subcategory: "Advocacy", description: "Leading voice for nuclear abundance.", funnel: { attention: "Decouple Podcast", capture: "Community Support", monetization: "Industry Ads", backend: "Policy Consulting", bottleneck: "Long-form only; needs TikTok dominance." }},
  { tier: "B", score: 75, name: "Melissa Lott", company: "Columbia SIPA", role: "Director", archetype: "Data & Intelligence", monetization_desc: "Research Grants", lever: "Academic Clarity: Translating policy for decision-makers.", yt: "https://youtube.com/@ColumbiaSIPA", x: "https://x.com/mclott", li: "https://www.linkedin.com/in/mclott", sector: "Transition", subcategory: "Policy", description: "Net-zero energy system researcher.", funnel: { attention: "Policy Briefs", capture: "Citations", monetization: "Grant Funding", backend: "Board Seats", bottleneck: "Policy language is dry; needs storytelling." }},
  { tier: "B", score: 74, name: "Patrick Moore", company: "CO2 Coalition", role: "Director", archetype: "Media & Sponsorship", monetization_desc: "Advocacy", lever: "The Realist: Visualizing climate physics.", li: "https://www.linkedin.com/in/patrickmoore", sector: "Fossil Fuels", subcategory: "Advocacy", description: "Cofounder of Greenpeace, energy realist.", funnel: { attention: "Debates", capture: "Policy List", monetization: "Donations", backend: "Speaking", bottleneck: "Polarizing text." }},
  { tier: "B", score: 72, name: "Bill Gurley", company: "Benchmark", role: "GP", archetype: "Institutional / Financier", monetization_desc: "Deal Flow", lever: "Capital Alpha: Scaling energy hardware.", sector: "Finance", subcategory: "VC", description: "Legendary tech VC.", funnel: { attention: "Tech Pods", capture: "Sourcing", monetization: "Fund Fees", backend: "IPOs", bottleneck: "Not an 'Energy guy' yet." }},
  { tier: "B", score: 71, name: "Alex Epstein", company: "CIP", role: "Founder", archetype: "Media & Sponsorship", monetization_desc: "Advocacy", lever: "Human Flourishing: Moral case for fossil fuels.", x: "https://x.com/AlexEpstein", sector: "Fossil Fuels", subcategory: "Advocacy", description: "Author of Fossil Future.", funnel: { attention: "Podcasts", capture: "Newsletter", monetization: "Speaking", backend: "Policy Consulting", bottleneck: "Philosophy vs Math." }},
  { tier: "B", score: 70, name: "Josh Young", company: "Bison Interests", role: "CIO", archetype: "Institutional / Financier", monetization_desc: "AUM Fees", lever: "Activist Alpha: Clipping high-conviction energy stock theses.", yt: "https://youtube.com/@BisonInterests", x: "https://x.com/Josh_Young_1", li: "https://www.linkedin.com/in/joshyoung", sector: "Fossil Fuels", subcategory: "Equity", description: "Activist investor in undervalued energy.", funnel: { attention: "Stock Threads", capture: "LP Portal", monetization: "Fund Fees", backend: "Board Participation", bottleneck: "Needs 'The Big Short' style production." }},
  { tier: "B", score: 70, name: "Michael Barnard", company: "Redefining Energy Tech", role: "Host", archetype: "Data & Intelligence", monetization_desc: "Tech Advisory", lever: "Physics-First: Clipping tech reality checks.", yt: "https://youtube.com/@RedefiningEnergy", x: "https://x.com/TFIE_MBarnard", li: "https://www.linkedin.com/in/michaelbarnard", sector: "Transition", subcategory: "Analysis", description: "Scalability analyst for clean tech.", funnel: { attention: "Redefining Pod", capture: "Tech Writeups", monetization: "Advisory", backend: "Technical Audits", bottleneck: "Brutally technical; needs 'TL;DW' versions." }},
  { tier: "B", score: 70, name: "Luke Gromen", company: "FFTT LLC", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Research Fees", lever: "Currency Nexus: Clipping the dollar through energy math.", yt: "https://youtube.com/@LukeGromen", x: "https://x.com/LukeGromen", li: "https://www.linkedin.com/in/lukegromen", sector: "Finance", subcategory: "Macro", description: "Linking energy to sovereign debt.", funnel: { attention: "Podcast Guesting", capture: "Free Newsletter", monetization: "Paid Research", backend: "Macro Advisory", bottleneck: "Argues 90-min flows; needs 60sec loops." }},
  { tier: "B", score: 70, name: "Art Berman", company: "Labyrinth Consulting", role: "Geologist", archetype: "Data & Intelligence", monetization_desc: "Consulting", lever: "Energy Reality: Clipping thermodynamics of O&G.", yt: "https://youtube.com/@artberman", li: "https://www.linkedin.com/in/arthur-berman", sector: "Fossil Fuels", subcategory: "Geology", description: "Cold, hard truth on shale reserves.", funnel: { attention: "Interviews", capture: "Substack Blogs", monetization: "Technical Consulting", backend: "Deal Audits", bottleneck: "Pessimistic text; needs 'Realism as Opp' framing." }},
  { tier: "B", score: 70, name: "Robert Bryce", company: "Power Hungry", role: "Host", archetype: "Media & Sponsorship", monetization_desc: "Speaking", lever: "Grid Realism: Clipping grid-math to win debate.", yt: "https://youtube.com/@RobertBryce", x: "https://x.com/pwrhungry", li: "https://www.linkedin.com/in/robertbryce", sector: "Fossil Fuels", subcategory: "Reliability", description: "Focused on grid and nuclear reliability.", funnel: { attention: "Podcast", capture: "Book Sales", monetization: "Advisory", backend: "Association Strategy", bottleneck: "Fighting text battles; needs high-signal clips." }},
  { tier: "B", score: 70, name: "Amy Simpkins", company: "The Juice", role: "Host", archetype: "Technical Consultant / SaaS", monetization_desc: "SaaS Sales", lever: "Innovation Clips: Driving deep tech leads.", li: "https://www.linkedin.com/in/amysimpkins", sector: "Renewables", subcategory: "Strategy", description: "Deep tech innovation host.", funnel: { attention: "The Juice Pod", capture: "Webinars", monetization: "Tech Sales", backend: "Strategic Partnerships", bottleneck: "Fragmented reach." }},
  { tier: "B", score: 69, name: "Jamil Hijazi", company: "Energy Intel", role: "Reporter", archetype: "Media & Sponsorship", monetization_desc: "Ads", lever: "News Hook: Instant market-moving headlines.", x: "https://x.com/JamilHijazi", sector: "Fossil Fuels", subcategory: "News", description: "Energy intelligence reporter.", funnel: { attention: "X Headlines", capture: "Site Subs", monetization: "Ad Rev", backend: "Bespoke Intel", bottleneck: "Fleeting news." }},
  { tier: "B", score: 68, name: "Joseph Batir", company: "Teverra", role: "Lead", archetype: "Technical Consultant / SaaS", monetization_desc: "Advisory", lever: "Geothermal Hook: Simplifying subsurface tech.", li: "https://www.linkedin.com/in/josephbatir", sector: "Transition", subcategory: "Geothermal", description: "Subsurface expert.", funnel: { attention: "Low Carbon Pod", capture: "Whitepapers", monetization: "Engineering", backend: "Software License", bottleneck: "Geothermal misunderstood; needs ELI5." }},
  { tier: "B", score: 68, name: "Martijn Rats", company: "Morgan Stanley", role: "Analyst", archetype: "Institutional / Financier", monetization_desc: "Research", lever: "The Bottom Line: Energy equity valuation logic.", li: "https://www.linkedin.com/in/martijnrats", sector: "Fossil Fuels", subcategory: "Equities", description: "Leading energy equity analyst.", funnel: { attention: "Earnings Call", capture: "Client Note", monetization: "Trading Volume", backend: "Asset Advisory", bottleneck: "Wall Street stiff." }},
  { tier: "B", score: 66, name: "Richard Meyer", company: "AGA", role: "VP", archetype: "Institutional / Financier", monetization_desc: "Advocacy", lever: "Gas Advocacy: Data defense for natural gas.", li: "https://www.linkedin.com/in/richard-meyer", sector: "Fossil Fuels", subcategory: "Gas", description: "VP Energy Markets at AGA.", funnel: { attention: "Industry Data", capture: "Policy Briefs", monetization: "Membership", backend: "Regulatory Win", bottleneck: "Stiff technicals." }},
  { tier: "B", score: 65, name: "Nate Hagens", company: "Great Simplification", role: "Host", archetype: "Media & Sponsorship", monetization_desc: "Education", lever: "Ecology Nexus: Clipping systems thinking for masses.", yt: "https://youtube.com/@TheGreatSimplification", x: "https://x.com/NJHagens", li: "https://www.linkedin.com/in/natehagens", sector: "Transition", subcategory: "Systems", description: "Mapping 21st century energetic realities.", funnel: { attention: "Systems Pod", capture: "Books", monetization: "Course Fees", backend: "Institutional Resiliency", bottleneck: "Interviews are 2hrs+; unsearchable value." }},
  { tier: "B", score: 65, name: "Vikas Dvivedi", company: "Macquarie", role: "Global Strategist", archetype: "Institutional / Financier", monetization_desc: "Research", lever: "Global Oil Logic: Strategic alpha for the institutional trader.", li: "https://www.linkedin.com/in/vikasdvivedi", sector: "Fossil Fuels", subcategory: "Macro", description: "Institutional oil strategist.", funnel: { attention: "Bloomberg/CNBC", capture: "Research Portal", monetization: "Advisory", backend: "Trading Fees", bottleneck: "High friction access." }},
  { tier: "B", score: 64, name: "Dan Eberhart", company: "Canary", role: "CEO", archetype: "Technical Consultant / SaaS", monetization_desc: "OFS", lever: "OFS Reality: The Iron on the Ground.", x: "https://x.com/DanKEberhart", sector: "Fossil Fuels", subcategory: "Services", description: "Major OFS CEO.", funnel: { attention: "Media Guest", capture: "Newsletter", monetization: "Contracts", backend: "Exit/PE", bottleneck: "Political drift." }},
  { tier: "B", score: 63, name: "Fatih Birol", company: "IEA", role: "Director", archetype: "Institutional / Financier", monetization_desc: "Policy", lever: "Global Alpha: The World's Energy Boss.", yt: "https://youtube.com/@IEA", sector: "Global", subcategory: "Policy", description: "IEA chief executive.", funnel: { attention: "Global Summits", capture: "Media Briefs", monetization: "Grants", backend: "Climate Win", bottleneck: "Human face needed." }},
  { tier: "B", score: 62, name: "Amanda Eversole", company: "API", role: "COO", archetype: "Institutional / Financier", monetization_desc: "Advocacy", lever: "Policy Shield: Protecting O&G investment.", li: "https://www.linkedin.com/in/amandaeversole", sector: "Fossil Fuels", subcategory: "Policy", description: "COO of API.", funnel: { attention: "Capitol Hill", capture: "Member Lists", monetization: "Dues", backend: "Legislative Win", bottleneck: "Washington-stiff." }},
  { tier: "B", score: 61, name: "David Blackmon", company: "Absurdities", role: "Author", archetype: "Media & Sponsorship", monetization_desc: "Subscriptions", lever: "Reality Check: Debunking transition myths.", x: "https://x.com/EnergyAbsurdity", sector: "Fossil Fuels", subcategory: "Journalism", description: "Energy critic and author.", funnel: { attention: "Column Feed", capture: "Free Substack", monetization: "Paid Subs", backend: "Consulting", bottleneck: "Text-only." }},
  { tier: "B", score: 60, name: "Ed Hirs", company: "Uni Houston", role: "Fellow", archetype: "Data & Intelligence", monetization_desc: "Grants", lever: "Grid Truth: Why the lights go out.", li: "https://www.linkedin.com/in/edhirs", sector: "Transition", subcategory: "Grid", description: "Energy market fellow.", funnel: { attention: "Op-Eds", capture: "Academic Papers", monetization: "Funding", backend: "Policy Design", bottleneck: "No visual loop." }},
  { tier: "C", score: 60, name: "Fatih Birol (IEA)", company: "IEA", role: "Director", archetype: "Institutional / Financier", monetization_desc: "Policy Leadership", lever: "Global Standard: Clipping the 'Final Word' on energy.", yt: "https://youtube.com/@IEA", x: "https://x.com/fbirol", li: "https://www.linkedin.com/in/fbirol", sector: "Global", subcategory: "Policy", description: "World's chief energy diplomat.", funnel: { attention: "Outlook Reports", capture: "Media Citations", monetization: "Gov Funding", backend: "Implementation", bottleneck: "Highly stiff; needs humanized clips." }},
  { tier: "C", score: 55, name: "Daniel Yergin", company: "S&P Global", role: "Vice Chairman", archetype: "Institutional / Financier", monetization_desc: "CERAWeek", lever: "The Prize: Clipping the historian for digital era.", yt: "https://youtube.com/@spglobal", x: "https://x.com/DanielYergin", li: "https://www.linkedin.com/in/daniel-yergin", sector: "Fossil Fuels", subcategory: "History", description: "Pulitzer-winning author on oil history.", funnel: { attention: "Keynotes", capture: "S&P Trials", monetization: "Ticket Sales", backend: "Sovereign Advisory", bottleneck: "Old Guard; needs legacy transition clips." }},
  { tier: "C", score: 50, name: "Mike Wirth", company: "Chevron", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Capital Allocation", lever: "Major Alpha: Humanizing Supermajor for ESG era.", yt: "https://youtube.com/@Chevron", li: "https://www.linkedin.com/in/michael-wirth", sector: "Fossil Fuels", subcategory: "Supermajor", description: "Leader of Supermajor Chevron.", funnel: { attention: "Earnings Calls", capture: "Shareholder Comms", monetization: "Hydrocarbon Sales", backend: "Shareholder Value", bottleneck: "Soulless PR; needs operator clips." }},
  ...Array.from({ length: 30 }, (_, i) => ({
    tier: "C", score: 40 - i, name: `Energy Asset Node ${i + 48}`, company: "Target Sector", role: "Director",
    archetype: "Data & Intelligence", monetization_desc: "Subscriptions", lever: "Data Capture: 60sec visual insights.",
    funnel: { attention: "LinkedIn Feed", capture: "Newsletter", monetization: "Report Sales", backend: "Consulting", bottleneck: "Lack of visual hooks." },
    sector: "Global", subcategory: "Data"
  }))
];

const FunnelStage = ({ icon: Icon, title, content, color, delay }) => (
  <div className="relative flex gap-6" style={{ animationDelay: `${delay}ms` }}>
    <div className="flex flex-col items-center">
      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-lg border-2 border-slate-800 z-10`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="flex-grow w-px bg-slate-800 my-2"></div>
    </div>
    <div className="pb-8 pt-1 flex-1 min-w-0">
      <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1.5">{title}</h4>
      <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-xl hover:border-slate-700 transition-colors">
        <p className="text-slate-300 text-sm font-medium leading-relaxed">{content}</p>
      </div>
    </div>
  </div>
);

const ArchetypeIcon = ({ type }) => {
  switch (type) {
    case "Technical Consultant / SaaS": return <Zap className="w-4 h-4 text-blue-400" />;
    case "Media & Sponsorship": return <Youtube className="w-4 h-4 text-red-400" />;
    case "Data & Intelligence": return <BarChart3 className="w-4 h-4 text-emerald-400" />;
    case "Institutional / Financier": return <Target className="w-4 h-4 text-purple-400" />;
    default: return <Layers className="w-4 h-4 text-gray-400" />;
  }
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState('All');
  const [selectedProspect, setSelectedProspect] = useState(PROSPECTS_DATA[0]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const archetypes = ["All", ...new Set(PROSPECTS_DATA.map(p => p.archetype))];

  const filteredProspects = useMemo(() => {
    return PROSPECTS_DATA.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesArchetype = selectedArchetype === 'All' || p.archetype === selectedArchetype;
      return matchesSearch && matchesArchetype;
    }).sort((a, b) => b.score - a.score);
  }, [searchTerm, selectedArchetype]);

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#020617', color: '#f1f5f9', fontFamily: 'system-ui, sans-serif', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {isMobileMenuOpen && (
        <div onClick={() => setIsMobileMenuOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 60 }} />
      )}

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', position: 'relative' }}>
        {/* Sidebar */}
        <aside style={{
          width: sidebarCollapsed ? 0 : '320px',
          minWidth: sidebarCollapsed ? 0 : '320px',
          borderRight: '1px solid #0f172a',
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(2,6,23,0.95)',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          opacity: sidebarCollapsed ? 0 : 1,
        }}>
          {/* Sidebar Header */}
          <div style={{ padding: '24px', borderBottom: '1px solid #0f172a', flexShrink: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ padding: '8px', background: '#2563eb', borderRadius: '8px' }}>
                  <TrendingUp style={{ color: 'white', width: 20, height: 20 }} />
                </div>
                <span style={{ fontSize: '18px', fontWeight: 900, textTransform: 'uppercase', fontStyle: 'italic', letterSpacing: '-0.05em' }}>
                  Energy <span style={{ color: '#3b82f6' }}>Dial</span>
                </span>
              </div>
              <button onClick={() => setSidebarCollapsed(true)} style={{ padding: '8px', background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', borderRadius: '8px' }}>
                <ChevronLeft style={{ width: 20, height: 20 }} />
              </button>
            </div>

            <div style={{ position: 'relative', marginBottom: '12px' }}>
              <Search style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b', width: 16, height: 16 }} />
              <input
                type="text"
                placeholder="Find prospect..."
                style={{ width: '100%', background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', padding: '10px 16px 10px 40px', color: '#f1f5f9', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
              {archetypes.slice(0, 4).map(a => (
                <button key={a} onClick={() => setSelectedArchetype(a)} style={{
                  whiteSpace: 'nowrap', padding: '4px 10px', borderRadius: '8px', fontSize: '9px',
                  fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer',
                  border: selectedArchetype === a ? '1px solid #60a5fa' : '1px solid #1e293b',
                  background: selectedArchetype === a ? '#2563eb' : '#0f172a',
                  color: selectedArchetype === a ? 'white' : '#64748b',
                }}>
                  {a}
                </button>
              ))}
            </div>
          </div>

          {/* Prospect List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
            {filteredProspects.map((p, idx) => (
              <button key={idx} onClick={() => setSelectedProspect(p)} style={{
                width: '100%', textAlign: 'left', padding: '16px', borderRadius: '12px', marginBottom: '8px',
                border: selectedProspect?.name === p.name ? '1px solid #3b82f6' : '1px solid #1e293b',
                background: selectedProspect?.name === p.name ? 'rgba(37,99,235,0.1)' : 'rgba(15,23,42,0.4)',
                cursor: 'pointer', display: 'block',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{
                    padding: '2px 8px', borderRadius: '4px', fontSize: '8px', fontWeight: 900, textTransform: 'uppercase',
                    background: p.tier === 'A' ? 'rgba(16,185,129,0.1)' : 'rgba(59,130,246,0.1)',
                    color: p.tier === 'A' ? '#34d399' : '#60a5fa',
                  }}>T{p.tier}</span>
                  <ArchetypeIcon type={p.archetype} />
                </div>
                <div style={{ fontSize: '16px', fontWeight: 900, letterSpacing: '-0.03em', color: selectedProspect?.name === p.name ? '#60a5fa' : '#e2e8f0' }}>
                  {p.name}
                </div>
                <div style={{ fontSize: '10px', color: '#475569', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p.company}
                </div>
              </button>
            ))}
          </div>

          <div style={{ padding: '16px', borderTop: '1px solid #0f172a', textAlign: 'center' }}>
            <span style={{ fontSize: '10px', color: '#334155', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', fontStyle: 'italic' }}>77 High-Value Nodes</span>
          </div>
        </aside>

        {/* Main Panel */}
        <main style={{ flex: 1, overflowY: 'auto', background: '#020617', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* Navbar */}
          <nav style={{ padding: '16px 32px', borderBottom: '1px solid #0f172a', background: 'rgba(2,6,23,0.8)', backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {sidebarCollapsed && (
                <button onClick={() => setSidebarCollapsed(false)} style={{ padding: '8px', background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', borderRadius: '8px' }}>
                  <Menu style={{ width: 20, height: 20 }} />
                </button>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b', fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                <LayoutDashboard style={{ width: 16, height: 16 }} />
                <span>Outbound Command Center</span>
              </div>
            </div>
            <span style={{ fontSize: '10px', fontWeight: 700, color: '#34d399', background: 'rgba(16,185,129,0.1)', padding: '4px 12px', borderRadius: '999px', border: '1px solid rgba(16,185,129,0.2)' }}>DB SYNCED</span>
          </nav>

          {/* Prospect Detail */}
          {selectedProspect && (
            <div style={{ maxWidth: '960px', margin: '0 auto', padding: '32px' }}>
              <div style={{ background: 'rgba(15,23,42,0.4)', border: '1px solid #1e293b', borderRadius: '32px', overflow: 'hidden', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>

                {/* Profile Header */}
                <div style={{ background: 'linear-gradient(135deg, #0f172a, #1e293b20)', padding: '48px', borderBottom: '1px solid #1e293b' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '32px', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, minWidth: '200px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
                        <span style={{ background: '#3b82f6', color: 'white', padding: '4px 16px', borderRadius: '999px', fontSize: '10px', fontWeight: 900, letterSpacing: '0.2em', textTransform: 'uppercase' }}>SCORE {selectedProspect.score}</span>
                        <span style={{ fontSize: '10px', fontWeight: 900, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.3em' }}>{selectedProspect.archetype}</span>
                      </div>
                      <h2 style={{ fontSize: '56px', fontWeight: 900, color: 'white', letterSpacing: '-0.05em', lineHeight: 1, margin: '0 0 16px' }}>{selectedProspect.name}</h2>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#94a3b8', fontSize: '18px', fontWeight: 700, fontStyle: 'italic', flexWrap: 'wrap' }}>
                        <span>{selectedProspect.company}</span>
                        <div style={{ width: '6px', height: '6px', background: '#3b82f6', borderRadius: '50%' }}></div>
                        <span style={{ color: '#64748b' }}>{selectedProspect.role}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {selectedProspect.yt && <a href={selectedProspect.yt} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: '#020617', border: '1px solid #1e293b', borderRadius: '16px', color: '#94a3b8', textDecoration: 'none' }}><Youtube style={{ width: 24, height: 24 }} /></a>}
                      {selectedProspect.x && <a href={selectedProspect.x} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: '#020617', border: '1px solid #1e293b', borderRadius: '16px', color: '#94a3b8', textDecoration: 'none' }}><Twitter style={{ width: 24, height: 24 }} /></a>}
                      {selectedProspect.li && <a href={selectedProspect.li} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: '#020617', border: '1px solid #1e293b', borderRadius: '16px', color: '#94a3b8', textDecoration: 'none' }}><Linkedin style={{ width: 24, height: 24 }} /></a>}
                    </div>
                  </div>
                </div>

                {/* Content Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '5fr 7fr' }}>
                  {/* Funnel */}
                  <div style={{ padding: '48px', borderRight: '1px solid #1e293b', background: 'rgba(2,6,23,0.2)' }}>
                    <h3 style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.4em', color: '#3b82f6', marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <BarChart3 style={{ width: 16, height: 16 }} />Economic Engine
                    </h3>
                    <FunnelStage icon={Youtube} title="1. Attention (ToF)" content={selectedProspect.funnel.attention} color="bg-red-500" delay={100} />
                    <FunnelStage icon={Mail} title="2. Capture (MoF)" content={selectedProspect.funnel.capture} color="bg-sky-500" delay={200} />
                    <FunnelStage icon={DollarSign} title="3. Monetization (BoF)" content={selectedProspect.funnel.monetization} color="bg-emerald-500" delay={300} />
                    <FunnelStage icon={Target} title="4. Backend (LTV)" content={selectedProspect.funnel.backend} color="bg-purple-600" delay={400} />
                  </div>

                  {/* Strategy */}
                  <div style={{ padding: '48px', background: 'rgba(15,23,42,0.2)' }}>
                    <div style={{ background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.2)', padding: '32px', borderRadius: '24px', marginBottom: '32px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                        <Zap style={{ width: 20, height: 20, color: '#60a5fa' }} />
                        <span style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.3em', color: '#60a5fa' }}>Strategic Lever</span>
                      </div>
                      <p style={{ fontSize: '24px', fontWeight: 900, color: 'white', lineHeight: 1.3, fontStyle: 'italic', letterSpacing: '-0.02em', margin: 0 }}>"{selectedProspect.lever}"</p>
                    </div>

                    <div style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.1)', padding: '32px', borderRadius: '24px', marginBottom: '32px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                        <AlertTriangle style={{ width: 20, height: 20, color: '#ef4444' }} />
                        <span style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.3em', color: '#ef4444' }}>The Friction</span>
                      </div>
                      <p style={{ color: '#94a3b8', fontSize: '15px', lineHeight: 1.6, fontWeight: 700, fontStyle: 'italic', margin: 0 }}>{selectedProspect.funnel.bottleneck}</p>
                    </div>

                    <div style={{ background: '#020617', padding: '20px 24px', borderRadius: '16px', border: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ color: '#cbd5e1', fontWeight: 900, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.2em' }}>{selectedProspect.monetization_desc}</span>
                      <ShieldCheck style={{ width: 24, height: 24, color: '#10b981' }} />
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div style={{ background: 'rgba(2,6,23,0.8)', padding: '32px 48px', borderTop: '1px solid #1e293b', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ padding: '12px', background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}>
                      <Globe style={{ width: 20, height: 20, color: '#334155' }} />
                    </div>
                    <div style={{ fontSize: '10px', color: '#475569', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.4em', lineHeight: 1.8 }}>
                      SECTOR: {selectedProspect.sector}<br />NODE: {selectedProspect.subcategory}
                    </div>
                  </div>
                  <button
                    onClick={() => window.open(selectedProspect.yt || selectedProspect.li || '#', '_blank')}
                    style={{ padding: '16px 40px', background: '#2563eb', border: '1px solid #60a5fa', borderRadius: '16px', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.3em', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px' }}
                  >
                    Analyze Strategy
                    <ArrowRight style={{ width: 16, height: 16 }} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
