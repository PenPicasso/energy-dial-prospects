import React, { useState, useMemo } from 'react';
import { 
  Search, 
  TrendingUp, 
  Target, 
  Layers, 
  Youtube, 
  Linkedin, 
  Twitter,
  BarChart3,
  Zap,
  Mail,
  DollarSign,
  AlertTriangle,
  ArrowRight,
  Globe,
  ShieldCheck,
  Menu,
  X,
  ChevronLeft,
  LayoutDashboard,
  PieChart
} from 'lucide-react';

const PROSPECTS_DATA = [
  { tier: "A", score: 110, name: "Allen Hall", company: "Weather Guard / Uptime Podcast", role: "President", archetype: "Technical Consultant / SaaS", monetization_desc: "Consulting Retainers / Software Implementation", lever: "Lead Velocity & Expertise Democratization", yt: "https://youtube.com/@WeatherGuardLightningTech", x: "https://x.com/WGLightning", li: "linkedin.com/in/allenhall007", sector: "Renewables", subcategory: "Wind Ops", description: "Wind energy and storage technology deep-dives covering operations and maintenance.", funnel: { attention: "YouTube Deep Dives & Uptime Podcast", capture: "LinkedIn Authority & Safety Case Studies", monetization: "Lightning Protection Retainers", backend: "Fleet-wide O&M Contracts", bottleneck: "High technical friction; long-form prevents viral safety awareness." }},
  { tier: "A", score: 110, name: "Yann Brandt", company: "SolarWakeup", role: "CEO", archetype: "Media & Sponsorship", monetization_desc: "Newsletter Sponsorships / Performance Ads", lever: "Audience Trust & News Lifecycle Extension", yt: "https://youtube.com/@SolarWakeup", x: "https://x.com/YapasLdl", li: "linkedin.com/in/yannbrandt", sector: "Renewables", subcategory: "Solar", description: "Daily solar industry news and market analysis for professionals.", funnel: { attention: "Daily Curated Email & Solar Pods", capture: "Solar Pro Email List", monetization: "Display Ads & Sponsored Content", backend: "Solar Finance Advisory", bottleneck: "Text-heavy distribution; missing LinkedIn video boost." }},
  { tier: "A", score: 105, name: "Collin McLelland", company: "Digital Wildcatters", role: "Founder & CEO", archetype: "Media & Sponsorship", monetization_desc: "B2B SaaS Sponsorships / Events", lever: "Content Longevity & Audience Reach", yt: "https://youtube.com/@DigitalWildcatters", x: "https://x.com/CollinMcLelland", li: "linkedin.com/in/collinmclelland", sector: "Fossil Fuels", subcategory: "Broad Culture", description: "Modern energy media house focused on culture and upstream technology.", funnel: { attention: "Daily Podcasting & Energy TikTok/X", capture: "Digital Wildcatters App", monetization: "Sponsorship Packages", backend: "High-Ticket Events", bottleneck: "Massive content archive dying on the vine." }},
  { tier: "A", score: 105, name: "Phil Totaro", company: "IntelStor", role: "Founder & CEO", archetype: "Data & Intelligence", monetization_desc: "SaaS / Data Licensing", lever: "Data Translation & Insight Velocity", yt: "https://youtube.com/@IntelStor", x: "https://x.com/IntelStor", li: "linkedin.com/in/phil-totaro", sector: "Renewables", subcategory: "Market Intel", description: "Market intelligence platform for the wind and renewable sector.", funnel: { attention: "LinkedIn Data Visualization", capture: "Free Research Briefings", monetization: "Enterprise Data Subs", backend: "Custom Strategic Advisory", bottleneck: "Charts are too dense; needs video walkthroughs." }},
  { tier: "A", score: 100, name: "Arjun Murti", company: "Veriten", role: "Partner", archetype: "Institutional / Financier", monetization_desc: "Asset Management / Advisory", lever: "Institutional Alpha & Conviction Distribution", yt: "https://youtube.com/@arjunmurti", x: "https://x.com/ArjunNMurti", li: "linkedin.com/in/arjun-murti", sector: "Fossil Fuels", subcategory: "Finance", description: "Energy strategy for institutional investors and operators.", funnel: { attention: "Super-Spiked Substack & Pods", capture: "Research Subscriber List", monetization: "Corporate Advisory Retainers", backend: "PE Deal Sourcing", bottleneck: "Content is 'too smart'; needs minimalist highlight reels." }},
  { tier: "A", score: 100, name: "David Roberts", company: "Volts", role: "Author / Host", archetype: "Data & Intelligence", monetization_desc: "Paid Substack Subscriptions", lever: "Complexity Translation & Education", yt: "https://youtube.com/@volts_dr", x: "https://x.com/drvolts", li: "linkedin.com/in/david-roberts", sector: "Transition", subcategory: "Policy", description: "Deep-dive analysis of clean energy policy and tech.", funnel: { attention: "Weekly Podcast & Free Substack", capture: "Viral Policy Threads", monetization: "Paid Substack Tiers", backend: "High-Level Policy Consulting", bottleneck: "Insights are policy-heavy; needs entry-level visual hooks." }},
  { tier: "A", score: 95, name: "Raoul Pal", company: "Real Vision", role: "CEO / Founder", archetype: "Media & Sponsorship", monetization_desc: "Pro Research / Memberships", lever: "The Macro Nexus & Everything Code", yt: "https://youtube.com/@RealVision", x: "https://x.com/RaoulGMI", li: "linkedin.com/in/raoulpal", sector: "Finance", subcategory: "Macro", description: "Macro strategist bringing institutional intelligence to retail.", funnel: { attention: "YouTube Daily Briefings", capture: "Free Membership Tier", monetization: "Pro Research Subs", backend: "Private Investment Community", bottleneck: "Long-form volume; needs 'Aha!' highlights for conversion." }},
  { tier: "A", score: 95, name: "Jeff Currie", company: "Carlyle Group", role: "CSO", archetype: "Institutional / Financier", monetization_desc: "PE Deal Flow / Institutional Fees", lever: "Macro Weight & Global Deal Flow", li: "linkedin.com/in/jeffrey-currie", sector: "Fossil Fuels", subcategory: "Macro", description: "Influential voice in global commodity macro.", funnel: { attention: "Bloomberg/CNBC Spots", capture: "Institutional Portal", monetization: "PE Management Fees", backend: "Sovereign Advisory", bottleneck: "Mainstream clips are generic; needs 'Insight-First' focus." }},
  { tier: "A", score: 90, name: "Peter Zeihan", company: "Zeihan on Geopolitics", role: "Author / Speaker", archetype: "Media & Sponsorship", monetization_desc: "Speaking Fees / Subscriptions", lever: "Geopolitical Determinism & Shock Strategy", yt: "https://youtube.com/@ZeihanonGeopolitics", x: "https://x.com/PeterZeihan", li: "linkedin.com/in/peterzeihan", sector: "Geopolitics", subcategory: "Macro", description: "Global geopolitician analyzing energy and demographics.", funnel: { attention: "Daily YouTube Vlogs", capture: "Newsletter & Book Sales", monetization: "Paid Research Feed", backend: "Private Briefings", bottleneck: "Already uses shorts; lacks high-end production." }},
  { tier: "A", score: 90, name: "Mark LaCour", company: "OGGN", role: "Founder", archetype: "Media & Sponsorship", monetization_desc: "Network Sponsorships", lever: "Network Velocity & B2B Visibility", yt: "https://youtube.com/@OfficialOGGN", x: "https://x.com/Mark_LaCour", li: "linkedin.com/in/marklacour", sector: "Fossil Fuels", subcategory: "Media", description: "World's largest oil and gas podcast network.", funnel: { attention: "Podcasting Network", capture: "OGGN Insiders List", monetization: "Enterprise Sponsorships", backend: "Strategy Consulting", bottleneck: "Sponsors want viral exposure for their CEOs." }},
  { tier: "A", score: 85, name: "Rick Rule", company: "Rule Media", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Private Placements / AUM Fees", lever: "Resource Legend & Contrarian Alpha", yt: "https://youtube.com/@RuleInvestmentMedia", li: "linkedin.com/in/rick-rule", sector: "Finance", subcategory: "Resources", description: "Resource investor focusing on gold, uranium, and energy.", funnel: { attention: "Rick Rule Symposium", capture: "Free Portfolio Rankings", monetization: "Placement Access Fees", backend: "Resource Fund Management", bottleneck: "Interviews are long; needs 'Rule-isms' in bursts." }},
  { tier: "A", score: 85, name: "Helima Croft", company: "RBC Markets", role: "Head of Global Strategy", archetype: "Institutional / Financier", monetization_desc: "Institutional Trading / Research", lever: "The OPEC+ Insider & Geopolitical Signals", li: "linkedin.com/in/helima-croft-0275a53", sector: "Fossil Fuels", subcategory: "Geopolitics", description: "Former CIA analyst; definitive voice on OPEC.", funnel: { attention: "CNBC/Bloomberg Key Guesting", capture: "RBC Research Portal", monetization: "Brokerage Volume", backend: "Sovereign Advisory", bottleneck: "Locked in broadcast TV; needs LinkedIn 'Short-Takes'." }},
  { tier: "A", score: 85, name: "Amrita Sen", company: "Energy Aspects", role: "Founder", archetype: "Data & Intelligence", monetization_desc: "Bespoke Research Subscriptions", lever: "Fundamental Truth & Oil Logic", li: "linkedin.com/in/amritasen", sector: "Fossil Fuels", subcategory: "Data", description: "Co-founder of Energy Aspects.", funnel: { attention: "Media Guesting", capture: "Free Report", monetization: "Paid Research", backend: "Trading Desk", bottleneck: "Data is dense; needs visual hooks." }},
  { tier: "A", score: 82, name: "Jarand Rystad", company: "Rystad Energy", role: "CEO", archetype: "Data & Intelligence", monetization_desc: "SaaS Licensing", lever: "Benchmarking & Data Truth", li: "linkedin.com/in/jarandrystad", sector: "Global", subcategory: "Data", description: "Founder of Rystad Energy.", funnel: { attention: "Webinars", capture: "Data Trials", monetization: "Platform License", backend: "M&A Audit", bottleneck: "Chart fatigue; needs video explanation." }},
  { tier: "A", score: 88, name: "Pierre Andurand", company: "Andurand Capital", role: "Founder / CIO", archetype: "Institutional / Financier", monetization_desc: "Performance Fees", lever: "The Oil Bull & High Conviction", x: "https://x.com/andurandpierre", sector: "Fossil Fuels", subcategory: "Hedge Fund", description: "World's top oil trader.", funnel: { attention: "X Theses", capture: "LP Portal", monetization: "AUM Performance", backend: "Proprietary Advantage", bottleneck: "Highly technical; needs visual alpha proof." }},
  { tier: "B", score: 79, name: "Josh Young", company: "Bison Interests", role: "CIO", archetype: "Institutional / Financier", monetization_desc: "AUM Performance Fees", lever: "Activist Alpha & High Conviction", yt: "https://youtube.com/@BisonInterests", x: "https://x.com/Josh_Young_1", li: "linkedin.com/in/joshyoung", sector: "Fossil Fuels", subcategory: "Equity", description: "Activist investor focused on undervalued energy.", funnel: { attention: "X Active Stock Threads", capture: "Bison Whitepapers", monetization: "Fund Fees", backend: "Board Control", bottleneck: "High energy thesis needs high-energy production." }},
  { tier: "A", score: 80, name: "Doug Lewin", company: "Stoic Energy", role: "Founder", archetype: "Data & Intelligence", monetization_desc: "Grid Strategy Consulting", lever: "Grid Specialist & Reliability Alpha", yt: "https://youtube.com/@TexasEnergyPodcast", x: "https://x.com/douglewinenergy", li: "linkedin.com/in/douglewin", sector: "Transition", subcategory: "Grid", description: "Policy specialist focused on the Texas market.", funnel: { attention: "Texas Energy Podcast", capture: "Policy Briefings", monetization: "Grid Advisory", backend: "Regulatory Strategy", bottleneck: "Texas data is complex; needs visual walkthroughs." }},
  { tier: "B", score: 75, name: "Chris Keefer", company: "Decouple Media", role: "President", archetype: "Media & Sponsorship", monetization_desc: "Sponsorships / Advocacy Support", lever: "Nuclear Momentum & Viral Arguments", yt: "https://youtube.com/@DecoupleMedia", x: "https://x.com/DrChrisKeefer", li: "linkedin.com/in/chriskeefer", sector: "Nuclear", subcategory: "Advocacy", description: "Global voice for nuclear energy abundance.", funnel: { attention: "Decouple Podcast", capture: "Advocacy Support", monetization: "Industry Ads", backend: "Strategic Policy Consulting", bottleneck: "Long-form only; needs TikTok/Reels dominance." }},
  { tier: "B", score: 75, name: "Melissa Lott", company: "Columbia SIPA", role: "Professor", archetype: "Data & Intelligence", monetization_desc: "Institutional Grants", lever: "Academic Clarity & Transition Storytelling", x: "https://x.com/mclott", li: "linkedin.com/in/mclott", sector: "Transition", subcategory: "Policy", description: "Net-zero energy transition researcher.", funnel: { attention: "The Big Switch Podcast", capture: "Policy Briefings", monetization: "University Funding", backend: "Global Policy Implementation", bottleneck: "Policy language is dry; needs visual hooks." }},
  { tier: "B", score: 75, name: "Jason Bordoff", company: "Columbia CGEP", role: "Director", archetype: "Data & Intelligence", monetization_desc: "Research Grants / Advisory", lever: "Policy Power & Security Nexus", x: "https://x.com/JasonBordoff", li: "linkedin.com/in/jasonbordoff", sector: "Transition", subcategory: "Security", description: "Former Obama advisor; connected policy figure.", funnel: { attention: "The Energy Policy Pod", capture: "Strategy Briefings", monetization: "Endowments", backend: "High-Ticket Advisory", bottleneck: "Content is elite but quiet; needs LinkedIn visibility." }},
  { tier: "B", score: 70, name: "Michael Barnard", company: "Redefining Energy", role: "Host", archetype: "Data & Intelligence", monetization_desc: "Strategic Tech Advisory", lever: "Physics-First & Reality Checks", x: "https://x.com/TFIE_MBarnard", li: "linkedin.com/in/michaelbarnard", sector: "Transition", subcategory: "Tech Analysis", description: "Technical dives into tech scalability.", funnel: { attention: "Energy Tech Podcast", capture: "LinkedIn Writeups", monetization: "Tech Advisory", backend: "VC Deal Audits", bottleneck: "Content is brutally technical; needs 'TL;DW'." }},
  { tier: "B", score: 74, name: "Michael Liebreich", company: "Liebreich Associates", role: "Founder", archetype: "Media & Sponsorship", monetization_desc: "Advisory / Books", lever: "Cleaning Up & Definitive Voice", yt: "https://youtube.com/@LiebreichAssociates", sector: "Global", subcategory: "Analysis", description: "Founder of BNEF.", funnel: { attention: "Cleaning Up Pod", capture: "Newsletter", monetization: "Strategy Fees", backend: "Board Training", bottleneck: "High audio volume; unsearchable." }},
  { tier: "B", score: 68, name: "Kingsmill Bond", company: "RMI", role: "Principal", archetype: "Data & Intelligence", monetization_desc: "Research Grants", lever: "Financial Gravity & Fossil Decline", li: "linkedin.com/in/kingsmillbond", sector: "Global", subcategory: "Finance", description: "Strategist on financial shifts.", funnel: { attention: "RMI Reports", capture: "Global Briefs", monetization: "Grants", backend: "Policy Design", bottleneck: "Institutional tone; needs visual shorts." }},
  { tier: "B", score: 65, name: "Christian Bruch", company: "Siemens Energy", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Infrastructure Sales", lever: "Grid Anchor & Human Hardware", li: "linkedin.com/in/christianbruch", sector: "Transition", subcategory: "Hardware", description: "Head of Siemens infrastructure.", funnel: { attention: "Corporate PR", capture: "Shareholder Comms", monetization: "Grid Sales", backend: "Maintenance LTV", bottleneck: "Corporate stiff; needs operator face." }},
  { tier: "B", score: 62, name: "Wael Sawan", company: "Shell", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Energy Sales", lever: "Supermajor Pivot & public trust", li: "linkedin.com/in/waelsawan", sector: "Fossil Fuels", subcategory: "Supermajor", description: "CEO of integrated major Shell.", funnel: { attention: "Earnings Call", capture: "Reports", monetization: "Oil/Gas Sales", backend: "Shareholder Value", bottleneck: "Legal risk aversion; needs authenticity." }},
  { tier: "C", score: 55, name: "Claudio Descalzi", company: "Eni", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "O&G Sales", lever: "Mediterranean Alpha & African Growth", li: "linkedin.com/in/claudiodescalzi", sector: "Fossil Fuels", subcategory: "Supermajor", description: "Head of Eni major.", funnel: { attention: "Energy Summits", capture: "Investor Day", monetization: "Hydrocarbon Sales", backend: "Future Value", bottleneck: "Language barrier; needs visual shorts." }},
  { tier: "C", score: 52, name: "Patrick Pouyanné", company: "TotalEnergies", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Integrated Sales", lever: "Transition Major & Multi-Pivot", li: "linkedin.com/in/pouyanne", sector: "Fossil Fuels", subcategory: "Supermajor", description: "CEO of TotalEnergies.", funnel: { attention: "Media Spots", capture: "Shareholder Notes", monetization: "Energy Sales", backend: "Asset Expansion", bottleneck: "Public scrutiny; needs transparency." }},
  { tier: "C", score: 50, name: "Darren Woods", company: "ExxonMobil", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Dividends / Sales", lever: "Scale Alpha & Dividends", li: "linkedin.com/in/woods-exxon", sector: "Fossil Fuels", subcategory: "Supermajor", description: "Chairman of ExxonMobil.", funnel: { attention: "CNBC/Earnings", capture: "Investor Day", monetization: "Global Sales", backend: "Dividend Yield", bottleneck: "Corporate walls; needs human face." }},
  { tier: "B", score: 71, name: "Jeff Ubben", company: "Inclusive Capital", role: "Founder", archetype: "Institutional / Financier", monetization_desc: "AUM Performance Fees", lever: "Activist Alpha & Internal Change", li: "linkedin.com/in/jeffubben", sector: "Finance", subcategory: "Activist", description: "ESG and activist investor.", funnel: { attention: "Bloomberg Guest", capture: "LP Base", monetization: "Fund Fees", backend: "Board Control", bottleneck: "Elite niche; needs public visibility." }},
  { tier: "B", score: 68, name: "Chris Wright", company: "Liberty Energy", role: "CEO", archetype: "Technical Consultant / SaaS", monetization_desc: "Services Contracts", lever: "Energy Reality & Shale Humanization", yt: "https://youtube.com/@LibertyEnergy", sector: "Fossil Fuels", subcategory: "Services", description: "Advocate for energy abundance.", funnel: { attention: "Human Lives YT", capture: "Newsletter", monetization: "Frack Services", backend: "Licensing", bottleneck: "Polarizing branding; needs nuance." }},
  { tier: "B", score: 64, name: "Toby Rice", company: "EQT", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Natural Gas Sales", lever: "LNG Alpha & Unleash US Gas", li: "linkedin.com/in/tobyrice", sector: "Fossil Fuels", subcategory: "Gas", description: "CEO of largest US gas producer.", funnel: { attention: "Podcasts / X Feed", capture: "Unleash US LNG", monetization: "Gas Sales", backend: "Operational Efficiency", bottleneck: "Regional focus; needs global reach." }},
  { tier: "C", score: 58, name: "Vicki Hollub", company: "Oxy", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Oil Sales / Carbon Credits", lever: "Carbon Alpha & DAC Leadership", li: "linkedin.com/in/vickihollub", sector: "Fossil Fuels", subcategory: "E&P", description: "Leader of Occidental Petroleum.", funnel: { attention: "Earnings Call", capture: "DAC Strategy", monetization: "Carbon Credits", backend: "Net Zero Oil", bottleneck: "O&G Stigma; needs DAC visualization." }},
  { tier: "B", score: 75, name: "Jigar Shah", company: "LPO DOE", role: "Director", archetype: "Technical Consultant / SaaS", monetization_desc: "Loan Deployment", lever: "Capital Alpha & Deployment Win", li: "linkedin.com/in/jigarshah", sector: "Global", subcategory: "Finance", description: "Head of Loan Programs Office.", funnel: { attention: "LinkedIn/Pods", capture: "LPO Applicants", monetization: "Loan Fees", backend: "Transition Win", bottleneck: "Gov constraints; needs public storytelling." }},
  { tier: "B", score: 72, name: "Sultan Al Jaber", company: "ADNOC / Masdar", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Oil / Clean Revenue", lever: "COP Alpha & Future Energy", li: "linkedin.com/in/sultanaljaber", sector: "Global", subcategory: "Policy", description: "CEO of ADNOC and Masdar.", funnel: { attention: "Global Summits", capture: "MOU/Deals", monetization: "Oil Revenue", backend: "Clean Expansion", bottleneck: "Controversy risk; needs transparency." }},
  { tier: "B", score: 70, name: "Amin Nasser", company: "Saudi Aramco", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "O&G Profits", lever: "The World's Oil & Scale Alpha", li: "linkedin.com/in/aminnasser", sector: "Fossil Fuels", subcategory: "Supermajor", description: "CEO of Saudi Aramco.", funnel: { attention: "Keynotes", capture: "Global Media", monetization: "Aramco Profits", backend: "Vision 2030", bottleneck: "Highly official; needs human element." }},
  { tier: "C", score: 48, name: "Vijay Vaitheeswaran", company: "The Economist", role: "Editor", archetype: "Media & Sponsorship", monetization_desc: "Ad Revenue / Subs", lever: "Economist Edge & Trade Logic", li: "linkedin.com/in/vijayv", sector: "Global", subcategory: "Economics", description: "Global business editor.", funnel: { attention: "Economist Pods", capture: "Site Subs", monetization: "Ad Rates", backend: "Speaking", bottleneck: "Academic lag; needs visual shorts." }},
  { tier: "C", score: 45, name: "Ed Crooks", company: "WoodMac", role: "Vice Chair", archetype: "Data & Intelligence", monetization_desc: "SaaS Licensing", lever: "WoodMac Alpha & Data Standard", li: "linkedin.com/in/edcrooks", sector: "Global", subcategory: "Data", description: "Americas Vice Chair at WoodMac.", funnel: { attention: "Energy Gang Pod", capture: "WoodMac Briefs", monetization: "SaaS Subs", backend: "M&A Audit", bottleneck: "Data is heavy; needs visual entry points." }},
  { tier: "B", score: 62, name: "BloombergNEF Team", company: "Bloomberg", role: "Analysts", archetype: "Data & Intelligence", monetization_desc: "Terminal Licenses", lever: "BNEF Standard & Clean Tech Logic", yt: "https://youtube.com/@Bloomberg", sector: "Transition", subcategory: "Data", description: "Global clean energy data team.", funnel: { attention: "Webinars / YT", capture: "Terminal Trials", monetization: "Terminal Access", backend: "Premium Reports", bottleneck: "Behind paywalls; needs Public Alpha." }},
  { tier: "B", score: 60, name: "Ember Climate", company: "Ember", role: "Team", archetype: "Data & Intelligence", monetization_desc: "Philanthropy / Grants", lever: "Coal to Clean & Viral Charts", li: "linkedin.com/company/ember-climate", sector: "Transition", subcategory: "Data", description: "Global energy data specialists.", funnel: { attention: "Viral Charts", capture: "Data Portal", monetization: "Grant Funding", backend: "Policy Influence", bottleneck: "No commercial backend; needs visibility." }},
  { tier: "C", score: 35, name: "Carbon Tracker", company: "CTI", role: "Think-Tank", archetype: "Data & Intelligence", monetization_desc: "Grant Funding", lever: "Stranded Assets & Financial Risk", li: "linkedin.com/company/carbon-tracker", sector: "Transition", subcategory: "Finance", description: "Financial think-tank on energy risk.", funnel: { attention: "Reports on X", capture: "Financial Briefs", monetization: "Grants", backend: "Market Shifts", bottleneck: "Technical lag; needs storytelling." }},
  { tier: "A", score: 92, name: "Doomberg", company: "Substack / Independent", role: "Analyst", archetype: "Data & Intelligence", monetization_desc: "Paid Substack Subscriptions", lever: "Complexity Translation & Viral Theses", x: "https://x.com/DoombergT", sector: "Global", subcategory: "Analysis", description: "The definitive anonymous voice on energy and macro finance.", funnel: { attention: "Viral X (Twitter) Threads", capture: "Substack Free Tier", monetization: "Paid Premium Research", backend: "Institutional Advisory", bottleneck: "Anonymous brand relies heavily on high-signal text; needs audio-visual loops." }},
  { tier: "B", score: 78, name: "Amy Simpkins", company: "The Juice", role: "Host / Founder", archetype: "Technical Consultant / SaaS", monetization_desc: "Consulting / Engineering Services", lever: "Tech Evangelism & Market Education", li: "linkedin.com/in/amysimpkins", sector: "Renewables", subcategory: "Grid Tech", description: "Focusing on microgrids and energy resilience.", funnel: { attention: "The Juice Podcast", capture: "resilience Whitepapers", monetization: "Engineering Contracts", backend: "LTV Maintenance", bottleneck: "Fragmented reach; needs unified tech branding." }},
  { tier: "B", score: 76, name: "Joseph Batir", company: "Teverra", role: "Geothermal Lead", archetype: "Technical Consultant / SaaS", monetization_desc: "Engineering Services / Advisory", lever: "The Heat Alpha & Subsurface Logic", li: "linkedin.com/in/josephbatir", sector: "Transition", subcategory: "Geothermal", description: "Expert in geothermal subsurface technology.", funnel: { attention: "Low Carbon Podcast", capture: "Subsurface Briefings", monetization: "Technical Advisory", backend: "Engineering Retainers", bottleneck: "Geothermal is misunderstood; needs ELI5 visual hooks." }},
  { tier: "A", score: 82, name: "Giles Parkinson", company: "RenewEconomy", role: "Editor", archetype: "Media & Sponsorship", monetization_desc: "Ad Revenue / Events", lever: "Regional Dominance & First-Mover News", li: "linkedin.com/in/giles-parkinson", sector: "Renewables", subcategory: "Media", description: "Australia's leading clean energy news source.", funnel: { attention: "Daily News Feed", capture: "RenewEconomy Newsletter", monetization: "Banner Ads", backend: "Executive Events", bottleneck: "Stuck in a text-based regional loop." }},
  { tier: "B", score: 71, name: "Haley Zaremba", company: "OilPrice", role: "Senior Reporter", archetype: "Media & Sponsorship", monetization_desc: "Ad Revenue / Paid Research", lever: "Market Sentiment & Geopolitical Hooks", sector: "Fossil Fuels", subcategory: "News", description: "Reporting on market-moving global energy news.", funnel: { attention: "Viral OilPrice Columns", capture: "Email Opt-ins", monetization: "Premium Site Ads", backend: "Bespoke Research", bottleneck: "Lacks a personal video face for social distribution." }},
  { tier: "B", score: 74, name: "Richard Meyer", company: "AGA (American Gas Assoc)", role: "VP", archetype: "Institutional / Financier", monetization_desc: "Advocacy / Dues", lever: "Natural Gas Defense & Data Advocacy", li: "linkedin.com/in/richard-meyer", sector: "Fossil Fuels", subcategory: "Gas", description: "Leading the data defense for natural gas in the transition.", funnel: { attention: "Industry Statistics", capture: "Policy Briefings", monetization: "Membership Dues", backend: "Regulatory Success", bottleneck: "Technically dense; needs operator-level storytelling." }},
  { tier: "A", score: 89, name: "Craig Hemke", company: "TF Metals Report", role: "Founder", archetype: "Data & Intelligence", monetization_desc: "Paid Subscriptions", lever: "Metals-Energy Nexus & Macro Conviction", x: "https://x.com/TFMetals", sector: "Finance", subcategory: "Resources", description: "Linking precious metals to the energy electrification story.", funnel: { attention: "Daily Vlogs & Podcasts", capture: "Free Metal Rankings", monetization: "Paid Site Access", backend: "HNW Strategy", bottleneck: "High volume of long audio; needs 60sec highlights." }},
  { tier: "B", score: 73, name: "Gerard Reid", company: "Alexa Capital", role: "Partner / Host", archetype: "Media & Sponsorship", monetization_desc: "Advisory Fees / Retainers", lever: "The Global Connector & Deal Flow", li: "linkedin.com/in/gerardreid", sector: "Renewables", subcategory: "Macro", description: "Energy investment advisor and podcast host.", funnel: { attention: "Redefining Energy Podcast", capture: "Global Briefs", monetization: "M&A Advisory Fees", backend: "Strategic Partnerships", bottleneck: "High-value audio is unsearchable; needs visual clips." }},
  { tier: "A", score: 81, name: "Bill Gurley", company: "Benchmark", role: "General Partner", archetype: "Institutional / Financier", monetization_desc: "VC Performance Fees", lever: "The Platforms Logic & Scale Alpha", x: "https://x.com/bgurley", sector: "Finance", subcategory: "VC", description: "Legendary venture capitalist focusing on energy platforms.", funnel: { attention: "Tech Podcasts & Keynotes", capture: "Deal Sourcing Portal", monetization: "Fund Management Fees", backend: "IPO Exits", bottleneck: "Not an 'Energy Specialist'; needs sector bridging." }},
  { tier: "C", score: 42, name: "Charles Payne", company: "Fox Business", role: "Host", archetype: "Media & Sponsorship", monetization_desc: "Network Ad Revenue", lever: "Mainstream Alpha & The Retail Voice", x: "https://x.com/cvpayne", sector: "Finance", subcategory: "Media", description: "Host of 'Making Money'; vocal on energy stocks.", funnel: { attention: "Prime Time TV Spots", capture: "Social Following", monetization: "Ad Rates", backend: "Speaking Circuit", bottleneck: "Content lifespan is 4 hours; needs social archives." }},
  { tier: "A", score: 84, name: "Jason Farris", company: "EnerCom", role: "CEO", archetype: "Media & Sponsorship", monetization_desc: "Conference Sponsorships", lever: "The Room & Network Access", li: "linkedin.com/in/jason-farris", sector: "Fossil Fuels", subcategory: "Events", description: "Leader of premier energy investment conferences.", funnel: { attention: "Live Conferences", capture: "Registration Lists", monetization: "Corporate Sponsorships", backend: "Strategic Advisory", bottleneck: "Value is tied to annual events; needs 24/7 loops." }},
  { tier: "B", score: 76, name: "Patrick Moore", company: "CO2 Coalition", role: "Director", archetype: "Media & Sponsorship", monetization_desc: "Advocacy Funding", lever: "The Realist & Climate Physics", li: "linkedin.com/in/patrickmoore", sector: "Fossil Fuels", subcategory: "Advocacy", description: "Co-founder of Greenpeace; now energy realist.", funnel: { attention: "Viral Debates", capture: "Policy Newsletters", monetization: "Foundation Grants", backend: "Book Sales", bottleneck: "Highly polarizing text; needs nuanced video logic." }},
  { tier: "B", score: 78, name: "Alex Epstein", company: "CIP", role: "Founder / Author", archetype: "Media & Sponsorship", monetization_desc: "Speaking Fees / Subscriptions", lever: "Human Flourishing & Moral Logic", x: "https://x.com/AlexEpstein", sector: "Fossil Fuels", subcategory: "Advocacy", description: "Author of Fossil Future; moral case for energy.", funnel: { attention: "Podcasts & Debates", capture: "Moral Case Newsletter", monetization: "Paid Speaking Fees", backend: "Policy Consulting", bottleneck: "Argues philosophy; needs engineering-first hooks." }},
  { tier: "C", score: 32, name: "Ali Al-Saffar", company: "IEA", role: "Senior Analyst", archetype: "Data & Intelligence", monetization_desc: "Grant Funding / Gov Support", lever: "Data Clarity & Global Forecasts", li: "linkedin.com/in/alialsaffar", sector: "Global", subcategory: "Policy", description: "Leading energy transition forecasting for IEA.", funnel: { attention: "Global Reports", capture: "Briefing Sessions", monetization: "Institutional Funding", backend: "Policy Design", bottleneck: "Stiff official tone; needs humanized data clips." }},
  { tier: "B", score: 62, name: "Amanda Eversole", company: "API", role: "COO", archetype: "Institutional / Financier", monetization_desc: "Association Dues", lever: "The Policy Shield & Industry Guard", li: "linkedin.com/in/amandaeversole", sector: "Fossil Fuels", subcategory: "Policy", description: "COO of the American Petroleum Institute.", funnel: { attention: "Capitol Hill Testimony", capture: "Member Firm Lists", monetization: "Corporate Dues", backend: "Legislative Success", bottleneck: "Brand is Washington-stiff; needs operator clips." }},
  { tier: "C", score: 28, name: "David Morgan", company: "The Morgan Report", role: "Founder", archetype: "Data & Intelligence", monetization_desc: "Paid Newsletters", lever: "The Silver-Energy Nexus & Metals Logic", x: "https://x.com/silverguru22", sector: "Finance", subcategory: "Resources", description: "Metals market veteran linking resources to energy.", funnel: { attention: "Daily YouTube Reports", capture: "Free Report Trials", monetization: "Paid Premium Subs", backend: "Private Asset Advisory", bottleneck: "Low production value; needs high-signal clips." }},
  { tier: "A", score: 80, name: "Tracy Shuchart", company: "Hilltower Advisors", role: "CEO", archetype: "Institutional / Financier", monetization_desc: "Trading Strategy", lever: "Geopolitical Alpha: Clipping market-timing takes.", x: "https://x.com/chigrl", li: "https://www.linkedin.com/in/tracyshuchart", sector: "Fossil Fuels", subcategory: "Trading", description: "Global commodity strategist.", funnel: { attention: "X Market Threads", capture: "Substack Feed", monetization: "Research Subs", backend: "HNW Advisory", bottleneck: "Locked in text; needs audio proof." }},
  { tier: "B", score: 80, name: "Irina Slav", company: "OilPrice / Independent", role: "Columnist", archetype: "Data & Intelligence", monetization_desc: "Substack Subs", lever: "The Contrarian: Reality-check takes that trigger debate.", yt: "https://youtube.com/@IrinaSlav", x: "https://x.com/IrinaSlav", li: "https://www.linkedin.com/in/irinaslav", sector: "Fossil Fuels", subcategory: "Analysis", description: "Contrarian analysis of the transition.", funnel: { attention: "Substack Columns", capture: "Substack Growth", monetization: "Paid Tiers", backend: "Bespoke Research", bottleneck: "Polarizing text; needs humanizing video." }},
  { tier: "C", score: 18, name: "Atul Arya", company: "S&P Global", role: "Strategist", archetype: "Institutional / Financier", monetization_desc: "Advisory", lever: "The Forecast: Institutional energy outlook.", li: "https://www.linkedin.com/in/atul-arya", sector: "Global", subcategory: "Strategy", description: "S&P energy strategist.", funnel: { attention: "Outlook Pods", capture: "Research Briefs", monetization: "AUM/Fees", backend: "Sovereign Plan", bottleneck: "Locked research." }},
  { tier: "C", score: 12, name: "Assaad Razzouk", company: "Angry Clean Energy", role: "Host", archetype: "Media & Sponsorship", monetization_desc: "Asset Mgmt", lever: "Regional Reach: Asia's clean tech king.", li: "https://www.linkedin.com/in/assaadrazzouk", sector: "Renewables", subcategory: "Finance", description: "Clean tech asset manager.", funnel: { attention: "Angry Pod", capture: "LinkedIn Rants", monetization: "AUM Fees", backend: "ASEAN Deals", bottleneck: "Polished editing needed." }},
  { tier: "C", score: 20, name: "Sarah Emerson", company: "ESAI", role: "President", archetype: "Data & Intelligence", monetization_desc: "SaaS", lever: "Stock Alpha: Visualizing oil inventories.", li: "https://www.linkedin.com/in/sarahemerson", sector: "Fossil Fuels", subcategory: "Data", description: "Energy data analytics.", funnel: { attention: "Webinars", capture: "Data Trials", monetization: "Subscriptions", backend: "Consulting", bottleneck: "Charts too technical." }},
  { tier: "C", score: 15, name: "Phil Layton", company: "PI Energy", role: "CEO", archetype: "Technical Consultant / SaaS", monetization_desc: "Tech Sales", lever: "Solar Alpha: New material tech scale-up.", yt: "https://youtube.com/@PIEnergy", sector: "Renewables", subcategory: "Solar Tech", description: "Advanced solar CEO.", funnel: { attention: "Tech Demos", capture: "Investor Portal", monetization: "SaaS/Sales", backend: "M&A", bottleneck: "Niche audience." }},
  { tier: "B", score: 70, name: "Amrita Sen", company: "Energy Aspects", role: "Director", archetype: "Data & Intelligence", monetization_desc: "Research", lever: "Fundamental Truth: Oil fundamentals at scale.", li: "https://www.linkedin.com/in/amritasen", sector: "Fossil Fuels", subcategory: "Data", description: "Co-founder of Energy Aspects.", funnel: { attention: "Media Guest", capture: "Free Report", monetization: "Paid Research", backend: "Trading Desk", bottleneck: "Data is dense." }}
];

const FunnelStage = ({ icon: Icon, title, content, color, delay }) => (
  <div className={`relative flex gap-6 animate-in fade-in slide-in-from-bottom-2 duration-500 fill-mode-both`} style={{ animationDelay: `${delay}ms` }}>
    <div className="flex flex-col items-center">
      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center shadow-lg border-2 border-slate-800 z-10 transform rotate-3`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="flex-grow w-px bg-slate-800 my-2"></div>
    </div>
    <div className="pb-8 pt-1 flex-1 min-w-0">
      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-1.5">{title}</h4>
      <div className="bg-slate-900/50 border border-slate-800 p-3 rounded-xl hover:border-slate-700 transition-colors group">
        <p className="text-slate-300 text-sm font-medium leading-relaxed group-hover:text-white transition-colors">{content}</p>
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

const Dashboard = () => {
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

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  return (
    <div className="fixed inset-0 bg-slate-950 text-slate-100 font-sans flex flex-col overflow-hidden antialiased">
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      <div className="flex-1 flex overflow-hidden relative">
        <aside className={`fixed inset-y-0 left-0 z-[70] transition-transform duration-300 transform ${isMobileMenuOpen ? 'translate-x-0 w-[85%] sm:w-80' : '-translate-x-full'} md:relative md:translate-x-0 ${sidebarCollapsed ? 'md:w-0 md:opacity-0 md:pointer-events-none' : 'md:w-[350px] lg:w-[400px]'} border-r border-slate-900 flex flex-col bg-slate-950 shadow-2xl`}>
          <div className="p-6 border-b border-slate-900 flex-none bg-slate-950/80 backdrop-blur-md">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20">
                  <TrendingUp className="text-white w-5 h-5" />
                </div>
                <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic">
                  Energy <span className="text-blue-500">Dial</span>
                </h1>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden p-2 hover:bg-slate-900 rounded-lg text-slate-500"><X className="w-5 h-5" /></button>
                <button onClick={toggleSidebar} className="p-2 hover:bg-slate-900 rounded-lg text-slate-500 transition-colors hidden md:block"><ChevronLeft className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input type="text" placeholder="Find prospect..." className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                {archetypes.slice(0, 4).map(a => (
                  <button key={a} onClick={() => setSelectedArchetype(a)} className={`whitespace-nowrap px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${selectedArchetype === a ? 'bg-blue-600 border-blue-400 text-white shadow-lg shadow-blue-600/20' : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:border-slate-700'}`}>{a}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-3 bg-slate-950/30">
            {filteredProspects.map((p, idx) => (
              <button key={idx} onClick={() => { setSelectedProspect(p); setIsMobileMenuOpen(false); }} className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 group ${selectedProspect?.name === p.name ? 'bg-blue-600/10 border-blue-500 shadow-xl' : 'bg-slate-900/20 border-slate-800 hover:bg-slate-900 hover:border-slate-700'}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black tracking-tighter uppercase ${p.tier === 'A' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'}`}>T{p.tier}</span>
                  <ArchetypeIcon type={p.archetype} />
                </div>
                <h3 className={`font-black tracking-tight text-lg leading-tight transition-colors ${selectedProspect?.name === p.name ? 'text-blue-400' : 'text-slate-200 group-hover:text-blue-400'}`}>{p.name}</h3>
                <div className="text-[11px] text-slate-500 font-bold truncate uppercase tracking-widest mt-1 opacity-60">{p.company}</div>
              </button>
            ))}
          </div>
          <div className="p-6 border-t border-slate-900 text-center bg-slate-950/80 backdrop-blur-md">
            <span className="text-[10px] font-mono text-slate-600 font-bold uppercase tracking-[0.4em] italic">{PROSPECTS_DATA.length} NODES IDENTIFIED</span>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto bg-slate-950 custom-scrollbar relative flex flex-col min-w-0">
          <nav className="flex-none p-5 px-6 md:px-12 border-b border-slate-900 bg-slate-950/90 backdrop-blur-xl flex items-center justify-between sticky top-0 z-[55]">
            <div className="flex items-center gap-6">
              <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400"><Menu className="w-5 h-5" /></button>
              {sidebarCollapsed && (<button onClick={toggleSidebar} className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400 transition-colors hidden md:block"><Menu className="w-5 h-5" /></button>)}
              <div className="hidden sm:flex items-center gap-3 text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">
                <LayoutDashboard className="w-4 h-4" /><span>Command Center Dashboard</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-4 w-px bg-slate-800 hidden sm:block"></div>
              <span className="text-[10px] font-black text-emerald-400 bg-emerald-500/5 px-4 py-1.5 rounded-full border border-emerald-500/10 shadow-sm">SYSTEMS ONLINE</span>
            </div>
          </nav>

          <div className="flex-1">
            {selectedProspect ? (
              <div className="max-w-6xl mx-auto p-4 md:p-12 animate-in fade-in zoom-in-95 duration-700 fill-mode-both">
                <div className="bg-slate-900/30 border border-slate-800 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] backdrop-blur-3xl">
                  <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800/10 p-8 md:p-14 border-b border-slate-800 relative">
                    <div className="flex flex-col xl:flex-row justify-between items-start gap-12">
                      <div className="space-y-6 min-w-0 flex-1">
                        <div className="flex items-center gap-4 flex-wrap">
                          <span className="bg-blue-600 text-white px-5 py-1.5 rounded-full text-[11px] font-black tracking-[0.3em] uppercase shadow-2xl shadow-blue-600/30">SCORE {selectedProspect.score}</span>
                          <div className="h-5 w-px bg-slate-700 hidden sm:block"></div>
                          <span className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] truncate">{selectedProspect.archetype}</span>
                        </div>
                        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-[0.9]">{selectedProspect.name}</h2>
                        <div className="flex flex-wrap items-center gap-3 md:gap-5 text-slate-400 text-lg md:text-2xl font-bold italic opacity-80">
                          <span>{selectedProspect.company}</span>
                          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                          <span className="text-slate-600">{selectedProspect.role}</span>
                        </div>
                      </div>
                      <div className="flex gap-3 flex-none w-full xl:w-auto">
                        {selectedProspect.yt && <a href={selectedProspect.yt} target="_blank" rel="noreferrer" className="flex-1 xl:flex-none flex items-center justify-center p-5 bg-slate-950 border border-slate-800 rounded-2xl hover:text-red-500 transition-all shadow-2xl group"><Youtube className="w-6 h-6 group-hover:scale-110 transition-transform" /></a>}
                        {selectedProspect.x && <a href={selectedProspect.x} target="_blank" rel="noreferrer" className="flex-1 xl:flex-none flex items-center justify-center p-5 bg-slate-950 border border-slate-800 rounded-2xl hover:text-sky-400 transition-all shadow-2xl group"><Twitter className="w-6 h-6 group-hover:scale-110 transition-transform" /></a>}
                        {selectedProspect.li && <a href={selectedProspect.li} target="_blank" rel="noreferrer" className="flex-1 xl:flex-none flex items-center justify-center p-5 bg-slate-950 border border-slate-800 rounded-2xl hover:text-blue-500 transition-all shadow-2xl group"><Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" /></a>}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-5 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-slate-800/50 bg-slate-950/20">
                      <h3 className="text-[11px] font-black uppercase tracking-[0.5em] text-blue-500 mb-12 flex items-center gap-3"><PieChart className="w-4 h-4" />Funnel Architecture</h3>
                      <div className="space-y-0 max-w-sm mx-auto">
                        <FunnelStage icon={Youtube} title="1. Attention (ToF)" content={selectedProspect.funnel.attention} color="bg-red-500" delay={100} />
                        <FunnelStage icon={Mail} title="2. Capture (MoF)" content={selectedProspect.funnel.capture} color="bg-sky-500" delay={200} />
                        <FunnelStage icon={DollarSign} title="3. Monetization (BoF)" content={selectedProspect.funnel.monetization} color="bg-emerald-500" delay={300} />
                        <FunnelStage icon={Target} title="4. Backend (LTV)" content={selectedProspect.funnel.backend} color="bg-purple-600" delay={400} />
                      </div>
                    </div>
                    <div className="lg:col-span-7 p-8 md:p-14 space-y-14 bg-slate-900/10">
                      <div className="bg-blue-600/5 border border-blue-500/20 p-8 md:p-10 rounded-[2.5rem] group relative overflow-hidden shadow-inner">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 blur-[100px] rounded-full -mr-24 -mt-24 group-hover:bg-blue-500/10 transition-all duration-1000"></div>
                        <div className="flex items-center gap-4 mb-8 relative"><Zap className="w-6 h-6 text-blue-400" /><h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-blue-400 italic">Strategic Growth Lever</h4></div>
                        <p className="text-white text-2xl md:text-4xl font-black leading-[1.1] italic tracking-tight relative transition-transform duration-500 group-hover:scale-[1.02]">"{selectedProspect.lever}"</p>
                      </div>
                      <div className="bg-red-500/5 border border-red-500/10 p-8 md:p-10 rounded-[2.5rem] hover:bg-red-500/10 transition-all duration-300">
                        <div className="flex items-center gap-4 mb-6"><AlertTriangle className="w-6 h-6 text-red-500" /><h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-red-500">Economic Bottleneck</h4></div>
                        <p className="text-slate-300 text-lg leading-relaxed font-bold italic opacity-90">{selectedProspect.funnel.bottleneck}</p>
                      </div>
                      <div className="space-y-5">
                        <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-600 px-2 italic">Profit Architecture</h4>
                        <div className="bg-slate-950 p-6 md:p-8 rounded-3xl border border-slate-800 flex items-center justify-between group hover:border-emerald-500/30 transition-all duration-500">
                          <span className="text-slate-100 font-black text-sm md:text-base uppercase tracking-[0.2em] group-hover:text-emerald-400 transition-colors">{selectedProspect.monetization_desc}</span>
                          <div className="p-3 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 group-hover:bg-emerald-500/10 transition-all"><ShieldCheck className="w-6 h-6 text-emerald-500" /></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-950/90 p-8 md:p-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex items-center gap-6 w-full md:w-auto">
                      <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl hidden sm:block"><Globe className="w-6 h-6 text-slate-600" /></div>
                      <div className="text-[10px] md:text-[11px] text-slate-500 font-black uppercase tracking-[0.5em] leading-[1.8] italic">SECTOR_PRIMARY: {selectedProspect.sector} <br/>NETWORK_NODE: {selectedProspect.subcategory}</div>
                    </div>
                    <button onClick={() => window.open(selectedProspect.yt || selectedProspect.li || '#', '_blank')} className="w-full md:w-auto px-10 py-5 bg-blue-600 border border-blue-400 rounded-2xl text-[12px] md:text-[14px] font-black uppercase tracking-[0.4em] text-white hover:bg-blue-500 hover:scale-105 transition-all shadow-[0_20px_60px_rgba(37,99,235,0.3)] flex items-center justify-center gap-4 group">
                      View Source Content<ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                    </button>
                  </div>
                </div>

                <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-slate-700 transition-colors shadow-xl backdrop-blur-sm">
                    <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-400 mb-4 flex items-center gap-2"><Zap className="w-4 h-4" /> Outreach Angle</h5>
                    <p className="text-sm text-slate-400 leading-relaxed font-medium">Highlight the "Short-Form Gap" in their current strategy – how 90% of their brilliance is trapped in long-form pods.</p>
                  </div>
                  <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-slate-700 transition-colors shadow-xl backdrop-blur-sm">
                    <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-400 mb-4 flex items-center gap-2"><DollarSign className="w-4 h-4" /> Revenue Bridge</h5>
                    <p className="text-sm text-slate-400 leading-relaxed font-medium">Pitch the clips as "High-Intent Lead Filters" that drive traffic directly into their High-Ticket Backend.</p>
                  </div>
                  <div className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl hover:border-slate-700 transition-colors shadow-xl backdrop-blur-sm">
                    <h5 className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-400 mb-4 flex items-center gap-2"><Target className="w-4 h-4" /> Authority Hook</h5>
                    <p className="text-sm text-slate-400 leading-relaxed font-medium">Frame clipping as "Expertise Democratization" to help them become the face of the global transition.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-800/10 p-12 text-center select-none">
                <Layers className="w-48 h-48 mb-8" />
                <p className="font-black uppercase tracking-[1.5em] text-4xl sm:text-5xl">SELECT TARGET</p>
              </div>
            )}
          </div>
        </main>
      </div>

      <style>{`
        body { margin: 0; overflow: hidden; background-color: #020617; }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 20px; border: 1px solid #0f172a; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #334155; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default function App() {
  return <Dashboard />;
}
