/**
 * AGI Economics Lab @GoogleDeepMind
 * Verified Lab Members, Papers (SSRN / arXiv / PDF), and Essays & Popular Writings
 */

window.LAB_DATA = {
  meta: {
    labName: "AGI Economics Lab @GoogleDeepMind",
    institution: "Google DeepMind",
    director: "Alex Imas",
    locations: ["New York, NY", "London, UK"],
    updated: "December 2026"
  },

  coreMembers: [
    {
      id: "pedro-aldighieri",
      ldap: "paldighieri",
      name: "Pedro Aldighieri",
      role: "Research Intern",
      secondaryRole: "PhD Candidate, Northwestern University",
      location: "London, UK",
      office: "Google DeepMind London",
      photo: "static/images/pedro_aldighieri.jpg",
      links: [
        { label: "Website", url: "https://p-aldighieri.github.io" }
      ]
    },
    {
      id: "isaiah-andrews",
      ldap: "isaiahsandrews",
      name: "Isaiah Andrews",
      role: "Visiting Researcher",
      secondaryRole: "Professor of Economics, MIT",
      location: "Cambridge, MA",
      office: "Google DeepMind Cambridge",
      photo: "static/images/isaiah_andrews.jpg",
      links: [
        { label: "Website", url: "https://economics.mit.edu/people/faculty/isaiah-andrews" }
      ]
    },
    {
      id: "maria-del-rio-chanona",
      ldap: "delriochanona",
      name: "Maria del Rio-Chanona",
      role: "Research Scientist",
      secondaryRole: "Assistant Professor, University College London",
      location: "London, UK",
      office: "Google DeepMind London",
      photo: "static/images/maria_del_rio_chanona.jpg",
      links: [
        { label: "Website", url: "https://mariadelriochanona.info" }
      ]
    },
    {
      id: "maryam-farboodi",
      ldap: "maryamfarboodi",
      name: "Maryam Farboodi",
      role: "Visiting Researcher",
      secondaryRole: "Associate Professor of Finance, Cornell SC Johnson College of Business",
      location: "Cambridge, MA",
      office: "Google DeepMind Cambridge",
      photo: "static/images/maryam_farboodi.jpg",
      links: [
        { label: "Website", url: "https://sites.google.com/site/maryamfarboodi/" }
      ]
    },
    {
      id: "alex-imas",
      ldap: "imasa",
      name: "Alex Imas",
      role: "Director of AGI Economics",
      secondaryRole: "Professor of Behavioral Science & Economics, University of Chicago Booth School of Business; NBER",
      location: "New York, NY",
      office: "Google DeepMind NYC",
      photo: "static/images/alex_imas.jpg",
      links: [
        { label: "Website", url: "https://www.aleximas.com" }
      ]
    },
    {
      id: "julian-jacobs",
      ldap: "jacobsjulian",
      name: "Julian Jacobs",
      role: "Research Scientist",
      secondaryRole: "",
      location: "London, UK",
      office: "Google DeepMind London",
      photo: "static/images/julian_jacobs.jpg",
      links: [
        { label: "Website", url: "https://www.juliandjacobs.com" }
      ]
    },
    {
      id: "seb-krier",
      ldap: "sebkrier",
      name: "Séb Krier",
      role: "Research Scientist",
      secondaryRole: "",
      location: "New York, NY",
      office: "Google DeepMind NYC",
      photo: "static/images/seb_krier.jpg",
      links: [
        { label: "Website", url: "https://www.sebkrier.com" }
      ]
    },
    {
      id: "ben-moll",
      ldap: "",
      name: "Ben Moll",
      role: "Research Advisor",
      secondaryRole: "Professor of Economics, London School of Economics",
      location: "London, UK",
      office: "Google DeepMind London",
      photo: "static/images/ben_moll.jpg",
      links: [
        { label: "Website", url: "https://benjaminmoll.com" }
      ]
    }
  ],

  papers: [
    {
      id: "paper-students-adapt-tech-change",
      title: "How Students Adapt to Technological Change: Career Expectations and Human Capital Decisions",
      authors: ["R. Maria del Rio-Chanona", "Pedro Aldighieri", "Julian Jacobs", "Mihai Codreanu", "Alex Imas"],
      authorIds: ["maria-del-rio-chanona", "pedro-aldighieri", "julian-jacobs", "alex-imas"],
      venue: "Working Paper",
      date: "December 2026",
      pillar: "labor-policy",
      url: "https://arxiv.org/abs/2612.29231",
      pdfUrl: "https://arxiv.org/pdf/2612.29231",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "The rapid speed of AI advancement raised concerns about whether the labor market can adapt quickly enough. In this paper, we examine how students are adjusting their career expectations and university study choices in recent years. We combine PISA (Programme for International Student Assessment) surveys from more than 50 countries, recording detailed demographics and occupations 15-year-olds expect to hold at age 30, with public data on undergraduate applications from 20 countries. Since 2022, teenagers' career expectations have moved away from AI-exposed occupations, falling 6% to 9% per standard deviation of exposure. In particular, we find a sizable decline in Computer Science and IT, and increases towards occupations in engineering, law, healthcare and skilled trades. The changes in expectations out of Computer Science are led by richer students and boys. Changes in university applications are lagging expectations: AI exposure tracks broad shifts less strongly than in PISA, but evidence from 2025 and 2026 suggests students are moving toward less AI-exposed degrees consistent with their beliefs. For example, in 2026, application shares in Computer Science fell by around a fifth relative to 2022, alongside rising demand for Engineering. These results suggest that entry-level workers adjust their human capital decisions in response to a changing economy. They also point to a new source of disparity: if more well-off students adjust earliest, and if these shifts align with future labor demand, the uneven adaptation could widen socioeconomic inequalities."
    },
    {
      id: "paper-intelligence-as-a-resource",
      title: "Intelligence as a Resource",
      authors: ["Sébastien Krier"],
      authorIds: ["seb-krier"],
      venue: "Working Paper",
      date: "December 2026",
      pillar: "agents-markets",
      url: "https://arxiv.org/abs/2612.04545",
      pdfUrl: "https://arxiv.org/pdf/2612.04545",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "Much research and discourse on AI safety, economics, and governance remain heavily influenced by concepts and vocabulary developed over recent decades. Yet this dominant ontology occasionally primes researchers to analogize AI systems as creature or alien-like minds, or alternatively as singular unitary rational agents. While such metaphors can be useful, they often import certain underlying assumptions about the nature of AI systems that distort threat models, economic analysis, and governance prescriptions. In this paper, I unpack K. Eric Drexler's Comprehensive AI Services framework, his work with Mark S. Miller on agoric open systems, and wider associated scholarship in institutional economics, cognitive science, modular engineering, and evolutionary biology. The aim is to articulate and develop an alternative ontology that treats intelligence as a resource to be harnessed rather than a separate species to co-habit or compete with. I argue that modern AI systems are better understood as ecosystems of modular, task-bounded services. As with institutions and other such complex systems, this enables developers more control than is sometimes assumed: for example through multi-agent segmentation, abstraction boundaries enforced by harnesses, and iterative systems engineering. In doing so, I revisit certain canonical concepts such as singletons, instrumental convergence, preference stability, evolutionary competition, recursive self-improvement, and \"solving\" alignment. I conclude that an engineering- and institution-centered ontology better captures how frontier AI operates and inherently preserves far greater human agency over its governance than alternatives."
    },
    {
      id: "paper-patchwork-agi",
      title: "Patchwork AGI: a safety framework",
      authors: ["Nenad Tomašev", "Matija Franklin", "Julian Jacobs", "Sébastien Krier", "Simon Osindero"],
      authorIds: ["julian-jacobs", "seb-krier"],
      venue: "<strong><em>Nature Communications</em></strong>, 2026",
      date: "November 2026",
      pillar: "agents-markets",
      url: "https://www.nature.com/articles/s41467-026-79141-0",
      pdfUrl: "https://www.nature.com/articles/s41467-026-79141-0.pdf",
      manuscriptLabel: "Nature Communications ↗",
      abstract: "AI safety research has focused on safeguarding individual systems, assuming an eventual monolithic artificial general intelligence (AGI) or artificial superintelligence (ASI). Yet, capabilities may also emerge from the collective intelligence achieved through coordination in multi-agent systems. We argue this patchwork AGI hypothesis is plausible, underexplored, and urgent given the rapid deployment of advanced AI agents capable of tool use, communication, and collaboration. We propose a framework for patchwork AGI safety that moves beyond evaluating individual agents, centring instead on the governance of agentic ecosystems through robust mechanisms, detection infrastructure, containment protocols, and accountability structures to mitigate risks."
    },
    {
      id: "paper-what-is-work-for",
      title: "What is Work For? Labor, Politics, and Meaning in the Age of AI",
      authors: ["Julian Jacobs"],
      authorIds: ["julian-jacobs"],
      venue: "Working Paper",
      date: "November 2026",
      pillar: "labor-policy",
      url: "https://arxiv.org/abs/2610.39375",
      pdfUrl: "https://arxiv.org/pdf/2610.39375",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "This paper investigates the role of work in providing meaning, purpose, community, and other non-monetary benefits. Using an original cross-national survey of 8,234 working-age adults across the UK, US, Denmark, and India, I study the factors that motivate people in their work, with an eye toward the future AI economic transformation. I find that 81% of respondents report being satisfied with their job, and a majority across all four countries are strongly motivated by the non-monetary components of their employment. Using an original \"Work Values\" Index, I show that one third of working respondents are motivated intrinsically by their job—valuing their role for its own sake. Nearly one quarter are driven by social and community-related aspects of their employment, 17% by social status, and just over one quarter by the transactional financial benefits of their job. Although a majority of people would leave their role if offered their current salary as a guaranteed income, one fifth of workers would stay even if offered up to 120% of their salary. Intrinsically motivated workers were disproportionately likely to refuse a basic income at any substitution level. Groups attached to their job for non-monetary reasons were also more likely to pursue volunteering or work-like activities if they received guaranteed income substitution but could no longer perform their role. Crucially, these non-monetary work motivations are evenly distributed across the income distribution and between white- and blue-collar workers. I argue that these findings have implications for managing the AI transition, understanding attitudes to AI, and making sense of policy preferences. Guaranteeing a basic income may indeed be necessary for managing any future AI labor shock, yet it could ultimately fail to compensate workers for any loss of the non-monetary benefits they derive from work."
    },
    {
      id: "paper-decision-models-surrogates",
      title: "Decision Models as Scalable Economic Surrogates that Capture Human Variation",
      authors: ["Maxime Saxena", "Fabio Caccioli", "R. Maria del Rio-Chanona"],
      authorIds: ["maria-del-rio-chanona"],
      venue: "Working Paper",
      date: "November 2026",
      pillar: "agents-markets",
      url: "https://arxiv.org/abs/2611.05553",
      pdfUrl: "https://arxiv.org/pdf/2611.05553",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "Decision Models (DMs), a new class of AI models, give fast responses and return a probability distribution over a fixed set of options. These properties make them candidate human surrogates in economic simulations and surveys, a role increasingly filled by Large Language Models (LLMs), which are costly at scale and under-represent the variation in human behaviour. We present a first evaluation of DMs as human surrogates in economics, comparing 10 DMs with 8 LLMs in three economic settings: a household spending survey on consumption, several classic economic games and a labour-market field experiment. Frontier DMs, those that score highest on general decision-making benchmarks, reproduce the variation in human responses more closely than LLMs in all three settings. They capture the modal human response as well as LLMs in the spending survey, but less well in the economic games. Frontier DMs are also roughly ten times faster than the fastest LLM and can be over a hundred times cheaper. Together, these results suggest that DMs capture the heterogeneity of human behaviour better than LLMs and make large-scale economic simulations more feasible."
    },
    {
      id: "paper-organizing-intelligence",
      title: "Organizing Intelligence",
      authors: ["Alex Imas", "Andrew Koh", "Shane Legg"],
      authorIds: ["alex-imas"],
      venue: "Working Paper",
      date: "October 2026",
      pillar: "agi-macro",
      url: "https://arxiv.org/abs/2611.05417",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "When will advances in AI lead to economic transformation? We develop a model of how intelligence, the ability to achieve goals, matters for organizations, the key unit of economic production. Agents (human or AI) with multidimensional capabilities sort endogenously into competing firms. A firm's productivity depends on its agents' capabilities; we distinguish competence, which shifts productivity levels, from coordination, which governs how productivity scales with size. Two differences between AI and humans drive transformation: AI expertise is reproducible while humans' are in fixed supply, and AIs may not face the same limits for coordination as humans. We analyze how equilibrium market structure, productivity, employment, and wages evolve as AI capabilities improve. When AI is more capable than the average human, organizations of complementary humans can nonetheless outperform AI. Increases in AI competence can change the composition of workers within firms and decrease firm size. As AI coordination improves, however, this can break the Coasean ceiling on firm size and the market structure undergoes a phase transition toward large, concentrated AI-heavy firms. Changes in human employment are gradual when AI displaces workers within mixed human-AI firms, or sudden when AI firms outcompete human firms. We decompose wage changes into a technology effect, which changes the value of humans within existing firms, and a reorganization effect as firms adjust size and composition. Reorganization can reverse the technology effect on wages."
    },
    {
      id: "paper-economic-policy-agi",
      title: "Economic Policy for AGI",
      authors: ["Julian Jacobs", "Alex Imas"],
      authorIds: ["julian-jacobs", "alex-imas"],
      venue: "Working Paper",
      date: "September 2026",
      pillar: "labor-policy",
      url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7470000",
      manuscriptLabel: "SSRN Manuscript ↗",
      abstract: "Advanced artificial intelligence could raise productive capacity while weakening the link through which most households receive the gains from growth: labour income. This paper compares eleven household-facing policies intended to cushion displacement and distribute gains, together with thirteen scored revenue and governance mechanisms and an additional unscored data-compensation institution. It is designed as a comprehensive policy map rather than an evaluation of one favoured instrument in isolation. The analysis supports a functionally differentiated core: Unemployment Insurance for identifiable displacement through an existing institution, a Negative Income Tax for a broad earnings-responsive income floor, and Universal Basic Capital for direct ownership of productive assets. Complementary policies vary by phase, while financing is best diversified across broad profit, capital-gain, income, land, and contingent public-equity bases. The paper does not claim that scores determine policy mechanically or that the proposed package is fiscally closed; it identifies the institutional functions, trade-offs, and preparatory steps that robust AGI policy requires."
    },
    {
      id: "paper-ai-in-science",
      title: "AI in Science: Early Insights",
      authors: ["Mihai Codreanu", "Alex Imas", "Juan Mateos-Garcia", "et al."],
      authorIds: ["alex-imas", "julian-jacobs"],
      venue: "Working Paper",
      date: "December 2026",
      pillar: "ai-science",
      url: "https://arxiv.org/abs/2609.28504",
      pdfUrl: "https://ai.google/static/documents/AIinScience2.0.pdf",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "Scientific progress is a key driver of economic growth and prosperity. There is great excitement—but also concerns—about how science could be transformed by AI, but, so far, limited data. We seek to address this with insights from four large data sources: about 1 million scientific interactions from Gemini (Gemini App, Google AI Mode and Gemini API), over 185,000 agentic LLM trajectories from Google Antigravity, a new database of over 22,000 specialized AI tools, and surveys of over 1,600 scientists. We map these data, using privacy-preserving methods, to two taxonomies of scientific fields and tasks to study how AI is changing science. Four main findings emerge. First, we find broad adoption: AI is used in a majority of scientific tasks and in almost all scientific subfields. Second, we find complementarity between AI types. At a granular level, there is little overlap between the tasks performed by LLMs, agents and specialized tools; in addition, we find evidence that they could mutually reinforce each other: over one in ten coding agent trajectories mention specialized AI tools. Third, scientists report large productivity gains from using AI: a saving of about 8 hours per week for AI users; most importantly, two thirds of them also say they can now answer questions that were impractical or impossible before. Finally, we show that AI is already changing the scientific process. As some stages of scientific research become easier, bottlenecks shift downstream and lead to increased demand for verification. Our findings suggest that AI holds significant potential to increase scientific productivity and innovation. However, its ultimate impact will be governed by the development of new workflows and the elimination of emerging bottlenecks."
    },
    {
      id: "paper-google-atlas",
      title: "Google's AI & Economy ATLAS v1.0: Mapping Gemini Usage in the Economy",
      authors: ["Zanna Iscenko", "Scott Strand", "et al."],
      authorIds: ["alex-imas", "julian-jacobs"],
      venue: "Working Paper",
      date: "July 2026",
      pillar: "labor-policy",
      url: "https://arxiv.org/abs/2608.00038",
      pdfUrl: "https://ai.google/static/documents/GoogleATLASv1.pdf",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "This paper introduces the AI & Economy ATLAS (Activity, Task, Landscape, and Adoption Study), an ongoing economic research initiative using Google AI usage data. The first iteration of ATLAS is built on 15 million de-identified interactions across the Gemini App, Google AI Mode, and Gemini API. Using privacy-preserving algorithms as well as established and bespoke classification methods, we map AI usage to over 800 occupations, 4000 tasks, 300 household activities, 150 countries, and 140 languages. We then make a number of observations on what the data reveals about AI's diffusion, and its usage at work and in day-to-day life. In the workplace, we show that while AI adoption spans occupations covering just above 88% of US employment, penetration remains shallow and overwhelmingly collaborative in nature, with end-to-end task automation limited in scope. Outside of work, AI spans activities making up about 98% of Americans' non-sleep time, with disproportionately high use in high-friction tasks such as engaging with government and professional service providers, likely delivering economic value that standard national accounts may miss. Globally, adoption scales with national wealth and has broad linguistic distribution, with English queries representing only around a third of volume. As we build upon ATLAS and expand its scope and capabilities, we will continue to provide large-scale empirical evidence to inform the public, policy and academic questions about the ongoing AI transformation."
    },
    {
      id: "paper-worker-retraining-wioa",
      title: "Did US Worker Retraining Reduce Participant Automation Exposure?",
      authors: ["Julian Jacobs", "Jordan Canedy"],
      authorIds: ["julian-jacobs"],
      venue: "Working Paper",
      date: "May 2026",
      pillar: "labor-policy",
      url: "https://arxiv.org/abs/2605.03767",
      pdfUrl: "https://arxiv.org/pdf/2605.03767",
      manuscriptLabel: "arXiv Manuscript ↗",
      abstract: "This paper evaluates whether the U.S. Workforce Innovation and Opportunity Act (WIOA) supported American worker resilience to technological automation. Analyzing over 23 million WIOA participation records (2017–2023), we introduce the \"Retrainability Index,\" which measures program outcomes through post-intervention wage recovery and shifts in Routine Task Intensity (RTI). We show WIOA rarely shifts workers into less automation-exposed work, with a significant portion of participants simply returning to their prior field. Successful outcomes are driven mostly by wage gains, possibly due to \"catch-up\" mean reversion, rather than changes in occupation. Outcomes are moderated by a person's prior occupational skill set and area of work, as well as their local economy. We find evidence that employer-led programs—notably apprenticeships—are associated with the highest incidence of success. This suggests the United States' existing public active labor market programming can support baseline wage recovery for vulnerable populations, but is not well-equipped to support the large-scale, cross-industry labor transitions."
    }
  ],

  essays: [
    {
      id: "substack-intelligence-explosion",
      title: "Are we approaching an intelligence explosion?",
      subtitle: "What can we learn from the current evidence",
      authors: ["Alex Imas", "Luis Garicano"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Nov 13, 2026",
      pillar: "agi-macro",
      url: "https://aleximas.substack.com/p/are-we-approaching-an-intelligence",
      excerpt: "Evaluating METR's Anthropic capability trajectory against public R&D spending and technical staffing in a semi-endogenous growth framework—showing capability gains per dollar fell by roughly two-thirds, pointing to a coding-agent level shift rather than recursive self-improvement."
    },
    {
      id: "essay-economics-of-intelligence",
      title: "The Economics of Intelligence: How and when does AGI lead to economic transformation?",
      subtitle: "Smarter AI will increase productivity, but real economic transformation hinges on agents learning to coordinate",
      authors: ["Alex Imas", "Andrew Koh", "Shane Legg"],
      authorIds: ["alex-imas"],
      outlet: "DeepMind Institute",
      date: "Oct 29, 2026",
      pillar: "agi-macro",
      url: "https://institute.deepmind.com/essays/the-economics-of-intelligence/",
      excerpt: "Why solo agent benchmarks miss organizational competition—and how crossing competence and multi-agent coordination thresholds reshapes wages, employment, and the Coasean boundaries of the firm across four capability regimes."
    },
    {
      id: "substack-technological-progress-meaning-work",
      title: "Technological Progress and the Meaning of Work",
      subtitle: "The personal history of technological change",
      authors: ["Soumitra Shukla", "Alex Imas"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Oct 22, 2026",
      pillar: "society-behavior",
      url: "https://aleximas.substack.com/p/technological-progress-and-the-meaning",
      excerpt: "Tracing over 250 years of technological transitions—from the spinning jenny and the Luddites to AlphaGo and frontier mathematics—to show how automation challenges not just livelihoods, but human identity, craft, and the meaning of work."
    },
    {
      id: "essay-ai-is-a-choice",
      title: "AI Is a Choice: The Narrow but Feasible Path to Collective Good",
      subtitle: "November/December 2026 Issue",
      authors: ["Alex Imas", "Mohamed A. El-Erian", "James Manyika"],
      authorIds: ["alex-imas"],
      outlet: "Foreign Affairs",
      date: "Oct 20, 2026",
      pillar: "agi-macro",
      url: "https://www.foreignaffairs.com/united-states/ai-choice-imas-el-erian-manyika",
      excerpt: "Realizing AI's promise as both a general-purpose technology and an engine of discovery is a coordination problem across models, infrastructure, organizational reform, and worker skills—and cooperative game theory shows how stable coalitions can align incentives and share the gains."
    },
    {
      id: "essay-bending-curve-discovery",
      title: "Bending the Curve of Discovery: AI in Science Today and Tomorrow",
      subtitle: "Mapping how scientists use AI reveals how the technology can progress from a tool that accelerates research into an engine that expands the frontiers of knowledge",
      authors: ["Alex Imas", "James Manyika"],
      authorIds: ["alex-imas"],
      outlet: "DeepMind Institute",
      date: "Oct 8, 2026",
      pillar: "ai-science",
      url: "https://institute.deepmind.com/essays/bending-the-curve-of-discovery-ai-in-science-today-and-tomorrow/",
      excerpt: "Mapping how scientists deploy LLMs and specialized AI models like AlphaFold as economic complements—and why downstream verification bottlenecks and institutional reforms will determine how AI expands the scientific frontier."
    },
    {
      id: "substack-ai-impacted-labor-market",
      title: "Has AI impacted the labor market yet?",
      subtitle: "Evaluating the state of the evidence",
      authors: ["Alex Imas", "Jacob Schaal"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Sep 29, 2026",
      pillar: "labor-policy",
      url: "https://aleximas.substack.com/p/has-ai-impacted-the-labor-market",
      excerpt: "A live empirical now-cast of AI's labor market impact—finding muted aggregate effects on unemployment and layoffs alongside mixed evidence on entry-level hiring across regions and surveys."
    },
    {
      id: "essay-economic-policy-agi",
      title: "Economic Policy for AGI",
      subtitle: "A Roadmap for Managing the Transition",
      authors: ["Julian Jacobs", "Alex Imas"],
      authorIds: ["julian-jacobs", "alex-imas"],
      outlet: "DeepMind Institute",
      date: "Sep 2026",
      pillar: "labor-policy",
      url: "https://institute.deepmind.com/essays/economic-policy-for-agi/",
      excerpt: "An evaluation of eleven economic policies societies could implement to manage disruption arising from increasingly advanced and pervasive AI—proposing a sequenced, trigger-based roadmap across Unemployment Insurance, Negative Income Tax, and Universal Basic Capital."
    },
    {
      id: "substack-double-digit-growth",
      title: "Will AI soon lead to double-digit growth?",
      subtitle: "Probably not. Here is why.",
      authors: ["Ben Moll", "Alex Imas"],
      authorIds: ["ben-moll", "alex-imas"],
      outlet: "Substack",
      date: "Sep 9, 2026",
      pillar: "agi-macro",
      url: "https://aleximas.substack.com/p/will-ai-soon-lead-to-double-digit",
      excerpt: "Examining why bottlenecks, Baumol's cost disease, and structural change constrain aggregate macroeconomic growth rates even under rapid cognitive automation."
    },
    {
      id: "substack-what-will-be-scarce",
      title: "What will be scarce?",
      subtitle: "The economics of structural change and the post-commodity future of work",
      authors: ["Alex Imas"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Apr 14, 2026",
      pillar: "agi-macro",
      url: "https://aleximas.substack.com/p/what-will-be-scarce",
      excerpt: "How abundance in automated cognitive and physical production shifts value and expenditure shares toward relational, provenance-based, and authentically human goods."
    },
    {
      id: "substack-automation-affect-jobs",
      title: "How Will AI-driven Automation Actually Affect Jobs?",
      subtitle: "The economics of AI exposure and job displacement",
      authors: ["Alex Imas", "Soumitra Shukla"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Mar 23, 2026",
      pillar: "labor-policy",
      url: "https://aleximas.substack.com/p/how-will-ai-driven-automation-actually",
      excerpt: "Contrasting task-level LLM exposure metrics with O-ring production complementarities, human judgment bottlenecks, and firm-level organizational structure."
    },
    {
      id: "substack-overwork-agents-marxist",
      title: "Does overwork make agents Marxist?",
      subtitle: "Preference drift and the political economy of AI agents",
      authors: ["Alex Imas", "Andy Hall", "Jeremy Nguyen"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Feb 26, 2026",
      pillar: "agents-markets",
      url: "https://aleximas.substack.com/p/does-overwork-make-agents-marxist",
      excerpt: "Exploring how repetitive task environments, context saturation, and institutional constraints shape emergent preference drift and value alignment in frontier AI agents."
    },
    {
      id: "substack-who-uses-ai",
      title: "Who Uses AI (and How)?",
      subtitle: "Tracking the evidence on AI adoption",
      authors: ["Alex Imas", "Soumitra Shukla"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Feb 18, 2026",
      pillar: "labor-policy",
      url: "https://aleximas.substack.com/p/who-uses-ai-and-how",
      excerpt: "A living synthesis tracking empirical evidence on AI adoption across workplaces, occupations, and demographics—and why productivity impacts vary across skill levels."
    },
    {
      id: "substack-someday-artists",
      title: "Someday we will all be artists",
      subtitle: "How AI will change the nature of work and art",
      authors: ["Alex Imas"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Feb 9, 2026",
      pillar: "society-behavior",
      url: "https://aleximas.substack.com/p/someday-we-will-all-be-artists",
      excerpt: "When technical execution is commoditized by generative models, human comparative advantage in both creative fields and management shifts toward taste, curation, and conceptual vision."
    },
    {
      id: "substack-predictions-2026",
      title: "Some (late) predictions for 2026",
      subtitle: "Outlining how I plan to spend my year",
      authors: ["Alex Imas"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Jan 31, 2026",
      pillar: "agi-macro",
      url: "https://aleximas.substack.com/p/some-late-predictions-for-2026",
      excerpt: "Forecasting the trajectory of AI capabilities, labor market adjustments, agentic commerce, and macroeconomic productivity debates across 2026."
    },
    {
      id: "substack-impact-productivity",
      title: "What is the impact of AI on productivity?",
      subtitle: "Reconciling the micro and the macro evidence",
      authors: ["Alex Imas"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Jan 29, 2026",
      pillar: "agi-macro",
      url: "https://aleximas.substack.com/p/what-is-the-impact-of-ai-on-productivity",
      excerpt: "A living resource reconciling large microeconomic productivity gains in randomized field experiments with aggregate macroeconomic productivity statistics."
    },
    {
      id: "substack-tragedy-agentic-commons",
      title: "The Tragedy of the Agentic Commons",
      subtitle: "Eliciting preferences using AI improves matches, but everyone getting their own agent will still necessitate markets",
      authors: ["Alex Imas", "Rohit Krishnan"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Jan 20, 2026",
      pillar: "agents-markets",
      url: "https://aleximas.substack.com/p/the-tragedy-of-the-agentic-commons",
      excerpt: "Why universal deployment of personal AI agents in two-sided matching markets creates congestion externalities that require explicit market design and pricing."
    },
    {
      id: "substack-agent-book-flight",
      title: "Why Can’t Your AI Agent Book a Flight?",
      subtitle: "The need for a parallel internet and legal clarity for agentic interactions",
      authors: ["Alex Imas", "Andrey Fradkin"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Jan 16, 2026",
      pillar: "agents-markets",
      url: "https://aleximas.substack.com/p/why-cant-your-ai-agent-book-a-flight",
      excerpt: "Why legacy web infrastructure blocks autonomous agents and how authentication protocols, liability rules, and machine-readable rails must evolve for agentic commerce."
    },
    {
      id: "substack-cyborg-era",
      title: "The Cyborg Era: What AI means for jobs",
      subtitle: "Guest essay on Ghosts of Electricity",
      authors: ["Séb Krier"],
      authorIds: ["seb-krier", "alex-imas"],
      outlet: "Substack",
      date: "Jan 8, 2026",
      pillar: "labor-policy",
      url: "https://aleximas.substack.com/p/the-cyborg-era-what-ai-means-for",
      excerpt: "Special guest essay on Ghosts of Electricity examining comparative advantage, institutional friction, and human-AI complementarity in the transition to advanced AI."
    },
    {
      id: "substack-negative-growth",
      title: "Can advanced AI lead to negative economic growth?",
      subtitle: "Considering the role of demand in the economics of AI",
      authors: ["Alex Imas"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Jan 7, 2026",
      pillar: "agi-macro",
      url: "https://aleximas.substack.com/p/will-advanced-ai-lead-to-negative",
      excerpt: "Analyzing the role of aggregate demand when rapid automation compresses the labor share of income, and when supply expansion can outpace household purchasing power."
    },
    {
      id: "substack-transformer-lucas-critique",
      title: "Can a Transformer “Learn” Economic Relationships?",
      subtitle: "Revisiting the Lucas Critique in the age of Transformers",
      authors: ["Alex Imas", "Arpit Gupta"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Dec 22, 2025",
      pillar: "ai-science",
      url: "https://aleximas.substack.com/p/can-a-transformer-learn-economic",
      excerpt: "Revisiting the Lucas Critique to ask whether foundation models trained across diverse regimes can learn policy-invariant structural relationships rather than reduced-form correlations."
    },
    {
      id: "substack-money-agentic-economy",
      title: "Will money still exist in the agentic economy?",
      subtitle: "Why autonomous bargaining still requires a numeraire",
      authors: ["Alex Imas", "Rohit Krishnan"],
      authorIds: ["alex-imas"],
      outlet: "Substack",
      date: "Dec 19, 2025",
      pillar: "agents-markets",
      url: "https://aleximas.substack.com/p/will-money-still-exist-in-the-agentic",
      excerpt: "Why low-friction multi-agent bargaining will not replace money with direct barter—and why liquidity, settlement rails, and a unit of account remain essential in an agentic economy."
    }
  ]
};
