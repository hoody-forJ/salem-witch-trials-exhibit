// Historical dataset powering the interactive visuals, primary source annotations,
// geographic divide map, demographic explorer, and 1630-1693 timeline.

export const STATIONS = [
  { id: 'hero', key: '1', shortLabel: 'Thesis', title: 'Title, Central Question & Thesis' },
  { id: 'evidence-1', key: '2', shortLabel: 'Ev. 1: Nurse', title: 'Evidence 1 · Primary Source: Rebecca Nurse' },
  { id: 'evidence-2', key: '3', shortLabel: 'Ev. 2: Good', title: 'Evidence 2 · Primary Source: Sarah Good' },
  { id: 'evidence-3', key: '4', shortLabel: 'Ev. 3: Map', title: 'Evidence 3 · Geographic & Economic Divide' },
  { id: 'evidence-4', key: '5', shortLabel: 'Ev. 4: Data', title: 'Evidence 4 · Demographics of the Accused' },
  { id: 'counterargument', key: '6', shortLabel: 'Counter', title: 'Counterargument & 1630–1693 Timeline' },
  { id: 'why-it-matters', key: '7', shortLabel: 'Period 2', title: 'Why It Matters · APUSH Period 2' },
  { id: 'works-cited', key: '8', shortLabel: 'Works Cited', title: 'Works Cited & Archival Sources' }
];

export const PRIMARY_ANNOTATIONS = {
  nurse: {
    defaultTitle: 'Click any highlighted phrase in the 1692 petition',
    defaultBody:
      'Inspect how 39 Salem Village neighbors — led by wealthy eastern patriarch Israel Porter — testified to Rebecca Nurse’s lifelong reputation to push back against the Putnams’ accusation.',
    phrases: {
      'many-years': {
        tag: 'Longstanding Reputation',
        quote: '"for: many years"',
        note: 'Rebecca Nurse was 71 years old and a respected church member for decades. Her sudden accusation in 1692 cannot be explained by a history of suspicious behavior — it followed a bitter property rivalry.'
      },
      'life-conversation': {
        tag: 'Model Puritan Conduct',
        quote: '"her: Life and conversation was According to her profession"',
        note: 'In 17th-century Puritan usage, "conversation" meant daily conduct and moral character, and "profession" meant religious faith. Even strict churchgoers affirmed she lived as a devout Puritan.'
      },
      'no-grounds': {
        tag: 'Factional Pushback',
        quote: '"we never had Any: cause or grounds to suspect her"',
        note: 'Signing a petition defending an accused witch in May 1692 carried real personal danger. Israel Porter and 38 mostly eastern neighbors risked themselves because they saw the accusation as an attack rooted in local land and factional disputes.'
      }
    }
  },
  good: {
    defaultTitle: 'Click any highlighted phrase in the examination record',
    defaultBody:
      'Magistrate John Hathorne’s very first line of questioning shows how poverty, begging, and neighborhood resentment were immediately framed as evidence of witchcraft.',
    phrases: {
      'muttering': {
        tag: 'Resentment Framed as Witchcraft',
        quote: '"muttering away"',
        note: 'Sarah Good grumbled under her breath when neighbors refused her food or shelter. Villagers interpreted her frustration not as hardship, but as curses — turning economic awkwardness into a criminal charge.'
      },
      'persons-houses': {
        tag: 'Economic Vulnerability',
        quote: '"from persons\' houses?"',
        note: 'Homeless and deeply in debt, Sarah Good depended on going door-to-door for charity. Targeting someone with zero wealth or legal standing gave the early accusations instant credibility across the village.'
      }
    }
  }
};

// Map schematic adapted from Paul Boyer & Stephen Nissenbaum, Salem Possessed (1974)
// Coordinate system: SVG viewBox 0 0 880 490
export const MAP_HOUSEHOLDS = [
  // Western Salem Village — Accuser households (crimson circles)
  { id: 'w1', x: 88, y: 146, faction: 'accuser', side: 'west', label: 'Western Farmstead (Accuser)', detail: 'Agricultural household in western Salem Village aligned with the pro-Parris faction.' },
  { id: 'w2', x: 132, y: 170, faction: 'accuser', side: 'west', label: 'Putnam-Allied Household', detail: 'Farming family bordering the Putnam holdings; supported Rev. Samuel Parris.' },
  { id: 'w3', x: 158, y: 128, faction: 'accuser', side: 'west', label: 'Northwest Accuser Farm', detail: 'Inland farm facing shrinking land plots and rising resentment toward Salem Town.' },
  { id: 'w4', x: 205, y: 158, faction: 'accuser', side: 'west', label: 'Putnam Family Core Cluster', detail: 'Edward, Thomas, and Jonathan Putnam filed multiple early warrants, including against Rebecca Nurse.', keyCluster: 'putnam' },
  { id: 'w5', x: 245, y: 142, faction: 'accuser', side: 'west', label: 'Western Accuser Household', detail: 'Supporter of village independence from Salem Town’s commercial leadership.' },
  { id: 'w6', x: 300, y: 174, faction: 'accuser', side: 'west', label: 'North-Central Accuser Farm', detail: 'Pro-Parris household situated northwest of the Meetinghouse.' },
  { id: 'w7', x: 318, y: 152, faction: 'accuser', side: 'west', label: 'Upper Western Accuser', detail: 'Western farming resident who testified during the 1692 examinations.' },
  { id: 'w8', x: 382, y: 172, faction: 'accuser', side: 'west', label: 'Borderline Accuser Household', detail: 'Located near the western boundary of the village divide.' },
  { id: 'w9', x: 106, y: 274, faction: 'accuser', side: 'west', label: 'Southwest Farmstead', detail: 'Rural western household supporting the accusations.' },
  { id: 'w10', x: 235, y: 218, faction: 'accuser', side: 'west', label: 'Central-West Accuser', detail: 'Close neighbor to both the Putnam cluster and the Parris parsonage.' },
  { id: 'w11', x: 280, y: 244, faction: 'accuser', side: 'west', label: 'Pro-Parris Household', detail: 'Aligned with the faction that wanted villagers to keep paying Parris’s salary and firewood tax.' },
  { id: 'w12', x: 196, y: 318, faction: 'accuser', side: 'west', label: 'Lower-West Accuser', detail: 'Western farming household involved in the 1692 complaints.' },
  { id: 'w13', x: 122, y: 362, faction: 'accuser', side: 'west', label: 'South-West Accuser Farm', detail: 'Outer agricultural plot far from the Ipswich Road trade corridor.' },
  { id: 'w14', x: 344, y: 360, faction: 'accuser', side: 'west', label: 'South-Central Accuser', detail: 'Pro-Parris supporter southwest of the eastern commercial zone.' },
  { id: 'w15', x: 400, y: 332, faction: 'accuser', side: 'west', label: 'Divide-Edge Accuser', detail: 'Accuser household just west of the economic boundary line.' },

  // Rare western accused/defender outliers (faithful to Boyer & Nissenbaum schematic)
  { id: 'wo1', x: 175, y: 350, faction: 'accused', side: 'west', label: 'Western Defender Outlier', detail: 'One of the very few accused or defender households located on the western side.' },
  { id: 'wo2', x: 310, y: 382, faction: 'accused', side: 'west', label: 'Southern Defender Outlier', detail: 'Outlier household allied with eastern defenders despite living near the south boundary.' },

  // Eastern Salem Village — Accused & Defender households (indigo triangles)
  { id: 'e1', x: 486, y: 136, faction: 'accused', side: 'east', label: 'Northern Eastern Defender', detail: 'Eastern household aligned with the anti-Parris committee.' },
  { id: 'e2', x: 525, y: 158, faction: 'accused', side: 'east', label: 'Porter-Allied Household', detail: 'Prosperous eastern neighbor connected to Salem Town markets.' },
  { id: 'e3', x: 562, y: 144, faction: 'accused', side: 'east', label: 'Ipswich Corridor Resident', detail: 'Lived close to the main trade road linking the village to Salem Town.' },
  { id: 'e4', x: 616, y: 126, faction: 'accused', side: 'east', label: 'Northeast Commercial Farm', detail: 'Benefited from easier access to Ipswich Road shipping and markets.' },
  { id: 'e5', x: 468, y: 204, faction: 'accused', side: 'east', label: 'Eastern Accused Household', detail: 'Resident targeted after tensions intensified over Parris’s ministry tax.' },
  { id: 'e6', x: 506, y: 228, faction: 'accused', side: 'east', label: 'Anti-Parris Voter', detail: 'Part of the eastern bloc that resisted paying Reverend Parris’s salary.' },
  { id: 'e7', x: 550, y: 204, faction: 'accused', side: 'east', label: 'Eastern Defender Household', detail: 'Neighbor who stood with the Porter faction during the 1692 crisis.' },
  { id: 'e8', x: 604, y: 184, faction: 'accused', side: 'east', label: 'Ipswich Road Merchant-Farmer', detail: 'Combined farming with trade access toward Salem Town.' },
  { id: 'e9', x: 650, y: 162, faction: 'accused', side: 'east', label: 'Roadside Commercial Household', detail: 'Situated directly beside Ipswich Road, symbolizing eastern prosperity.' },
  { id: 'e10', x: 576, y: 244, faction: 'accused', side: 'east', label: 'Rebecca Nurse Homestead', detail: '71-year-old respected church member whose family had prior land disputes with the Putnams. Accused March 23, 1692; defended by Israel Porter and 38 neighbors.', keyCluster: 'nurse' },
  { id: 'e11', x: 516, y: 274, faction: 'accused', side: 'east', label: 'Israel Porter Estate', detail: 'Head of Salem Village’s wealthiest family, deeply connected to Salem Town commerce. Led the May 1692 defense petition for Rebecca Nurse.', keyCluster: 'porter' },
  { id: 'e12', x: 604, y: 334, faction: 'accused', side: 'east', label: 'Nurse Petition Signer', detail: 'One of the 38 eastern neighbors who signed the petition defending Rebecca Nurse.' },
  { id: 'e13', x: 632, y: 284, faction: 'accused', side: 'east', label: 'East-Side Defender', detail: 'Prosperous household bordering Ipswich Road.' },
  { id: 'e14', x: 500, y: 368, faction: 'accused', side: 'east', label: 'Southeast Defender', detail: 'Anti-Parris resident near the southern approach to Salem Town.' },
  { id: 'e15', x: 562, y: 356, faction: 'accused', side: 'east', label: 'Eastern Accused & Defender', detail: 'Eastern neighbor impacted by the 1692 wave of warrants.' },
  { id: 'e16', x: 608, y: 364, faction: 'accused', side: 'east', label: 'Salem Town Border Household', detail: 'Resident with direct economic ties to Salem Town merchants.' },

  // Rare eastern accuser outliers (faithful to schematic)
  { id: 'eo1', x: 506, y: 170, faction: 'accuser', side: 'east', label: 'Eastern Accuser Outlier', detail: 'One of the few accuser households living east of the village divide.' },
  { id: 'eo2', x: 486, y: 366, faction: 'accuser', side: 'east', label: 'Southeast Accuser Outlier', detail: 'Pro-Parris outlier situated in the southeastern section.' }
];

export const MAP_LANDMARKS = [
  {
    id: 'putnam',
    name: 'Putnam Family Cluster (West)',
    badge: 'Accuser Faction · West',
    badgeClass: 'badge-crimson',
    x: 205,
    y: 158,
    economicStatus: 'Struggling inland farmers relying on shrinking agricultural land; sought independence from Salem Town.',
    roleIn1692: 'Edward and Jonathan Putnam filed the March 23, 1692 arrest warrant against Rebecca Nurse; Putnam family members drove dozens of accusations.',
    thesisLink: 'Shows how economically frustrated western farmers led the accusations against wealthier or rival neighbors.'
  },
  {
    id: 'meetinghouse',
    name: 'Meetinghouse & Parris Parsonage',
    badge: 'Institutional Flashpoint',
    badgeClass: 'badge-ink',
    x: 386,
    y: 228,
    economicStatus: 'Center of village tax disputes over Reverend Samuel Parris’s salary, house deed, and firewood supply.',
    roleIn1692: 'In October 1691, an anti-Parris committee (mostly easterners) refused to pay local taxes for Parris. Months later, the first fits began inside Parris’s own parsonage.',
    thesisLink: 'Proves the crisis erupted right after a bitter local tax battle — not out of thin air.'
  },
  {
    id: 'nurse',
    name: 'Rebecca Nurse Homestead (East)',
    badge: 'Accused · Eastern Village',
    badgeClass: 'badge-indigo',
    x: 576,
    y: 244,
    economicStatus: 'Respected 71-year-old Puritan matriarch on a prosperous eastern farmstead whose family had prior land disputes with the Putnams.',
    roleIn1692: 'Accused by Edward & Jonathan Putnam on March 23, 1692, defended by 39 neighbors in May, yet executed in July.',
    thesisLink: 'Even a devout church member became a target when her family stood on the opposite side of a land and factional rivalry.'
  },
  {
    id: 'porter',
    name: 'Israel Porter Estate (East)',
    badge: 'Defender · Commercial Ally',
    badgeClass: 'badge-indigo',
    x: 516,
    y: 274,
    economicStatus: 'Head of Salem Village’s wealthiest family, tied through marriage and trade to Salem Town merchants.',
    roleIn1692: 'Led the anti-Parris opposition and organized 38 neighbors to sign the May 1692 petition defending Rebecca Nurse.',
    thesisLink: 'Highlights the organized economic coalition in eastern Salem Village pushing back against western accusers.'
  },
  {
    id: 'ipswich',
    name: 'Ipswich Road (Main Trade Route)',
    badge: 'Economic Corridor',
    badgeClass: 'badge-brass',
    x: 682,
    y: 236,
    economicStatus: 'Major commercial artery linking eastern Salem Village farms directly to Salem Town’s port, taverns, and Atlantic trade.',
    roleIn1692: 'Households clustered near Ipswich Road gained greater wealth and commercial ties — and disproportionately ended up among the accused and defenders.',
    thesisLink: 'Makes the invisible economic boundary physical: proximity to trade shaped which side of the trials you fell on.'
  },
  {
    id: 'salem-town',
    name: 'Salem Town (Port & Courts)',
    badge: 'Wealthy Port Center',
    badgeClass: 'badge-indigo',
    x: 785,
    y: 162,
    economicStatus: 'Thriving Atlantic port filled with merchants, shipping warehouses, and colonial courts.',
    roleIn1692: 'Controlled Salem Village’s taxes and politics while growing richer through trade, fueling deep resentment among western Salem Village farmers.',
    thesisLink: 'Connects the village crisis directly to APUSH Period 2’s shift from agrarian Puritan towns to Atlantic commerce.'
  }
];

export const DEMOGRAPHICS_DATA = {
  gender: [
    {
      id: 'women',
      label: 'Women',
      pct: 80,
      displayPct: '~80%',
      color: '#9B2226',
      summary: 'Nearly 80% of the 200+ people accused during 1692–1693 were women — disproportionately either impoverished outcasts (Sarah Good, Tituba) or older property-owning women (Bridget Bishop, Rebecca Nurse).'
    },
    {
      id: 'men',
      label: 'Men',
      pct: 20,
      displayPct: '~20%',
      color: '#1D3E63',
      summary: 'Roughly 20% of the accused were men, often relatives or defenders of accused women, or men entangled in local property and legal conflicts (such as Giles Corey).'
    }
  ],
  outcomes: [
    {
      id: 'hanged-women',
      label: 'Hanged (Women)',
      count: 14,
      displayCount: '14',
      gender: 'women',
      color: '#9B2226',
      share: '70% of the 20 executed',
      note: '14 of the 19 people hanged were women — including both vulnerable outcasts like Sarah Good and respected older property-linked women like Rebecca Nurse and Bridget Bishop.'
    },
    {
      id: 'hanged-men',
      label: 'Hanged (Men)',
      count: 5,
      displayCount: '5',
      gender: 'men',
      color: '#1D3E63',
      share: '25% of the 20 executed',
      note: '5 men were hanged during the 1692 trials, frequently accused alongside wives or after publicly questioning the court’s proceedings.'
    },
    {
      id: 'pressed-man',
      label: 'Pressed to Death (Giles Corey, Man)',
      count: 1,
      displayCount: '1',
      gender: 'men',
      color: '#2B303A',
      share: '5% of the 20 executed',
      note: '81-year-old landowner Giles Corey refused to enter a plea of guilty or not guilty, enduring heavy stones over two days so the court could not try him and strip his estate from his heirs.'
    },
    {
      id: 'died-jail',
      label: 'Died in Jail (At Least 5)',
      count: 5,
      displayCount: '5+ (at least)',
      gender: 'all',
      color: '#8C94A0',
      share: 'Additional fatalities in custody',
      note: 'At least five accused prisoners — including elderly women and Sarah Good’s infant daughter — died in harsh colonial jail conditions before or after trial.'
    }
  ],
  profiles: {
    marginalized: {
      title: 'Group A: Poor, Unmarried, or Enslaved Women',
      examples: 'Sarah Good · Tituba',
      status: 'Zero legal or financial shield',
      whyTargeted:
        'Women who depended on charity, owed debts, or were enslaved did not fit Puritan ideals of self-sufficient order. Accusing them first met little resistance and built credibility for the accusers.',
      evidenceLink: 'Seen directly in Evidence 2 (March 1, 1692 Examination of Sarah Good).'
    },
    property: {
      title: 'Group B: Older Property-Owning or Independent Women',
      examples: 'Rebecca Nurse · Bridget Bishop',
      status: 'Challenged male inheritance norms',
      whyTargeted:
        'Under Puritan custom, land and authority were expected to pass through men. Older women who owned land, ran businesses, or stood to inherit without a male heir threatened traditional economic hierarchy.',
      evidenceLink: 'Seen directly in Evidence 1 (Putnam vs. Nurse land dispute) & court execution records.'
    }
  }
};

export const TIMELINE_EVENTS = [
  {
    id: 't1',
    year: '1630–1690',
    shortLabel: '60+ Years',
    title: 'Six Decades of Puritan Belief — Without Mass Trials',
    phase: 'baseline',
    religiousFactor: 'Puritans held literal Biblical beliefs about the Devil and witchcraft continuously for over 60 years.',
    economicFactor: 'No single localized tax revolt or village factional collapse had yet triggered mass neighbor-on-neighbor accusations.',
    takeaway: 'Proves religion was a constant background condition — not the trigger that suddenly caused 20 executions in 1692.'
  },
  {
    id: 't2',
    year: 'Oct 1691',
    shortLabel: 'Oct 1691',
    title: 'Eastern Anti-Parris Committee Refuses Village Taxes',
    phase: 'flashpoint',
    religiousFactor: 'Conflict centered on Reverend Samuel Parris’s ministry — yet the fight was over salary, land deed, and firewood.',
    economicFactor: 'An anti-Parris committee made up mostly of wealthier eastern residents voted to withhold local taxes supporting Parris.',
    takeaway: 'This bitter financial and political split fractured Salem Village right before the first accusations broke out.'
  },
  {
    id: 't3',
    year: 'Mar 1, 1692',
    shortLabel: 'Mar 1, 1692',
    title: 'Examination of Sarah Good: Targeting the Powerless First',
    phase: 'escalation',
    religiousFactor: 'Magistrates framed neighborhood "muttering" as supernatural malice.',
    economicFactor: 'Sarah Good was homeless, deeply in debt, and relied on begging — giving her no financial or social protection.',
    takeaway: 'Attacking an unpopular poor neighbor made the first accusations easy to accept, building momentum for bigger targets.'
  },
  {
    id: 't4',
    year: 'Mar–May 1692',
    shortLabel: 'Spring 1692',
    title: 'Putnams Accuse Rebecca Nurse; Porter & 38 Neighbors Defend Her',
    phase: 'escalation',
    religiousFactor: 'Even a 71-year-old devout church member with a spotless religious reputation was arrested.',
    economicFactor: 'Edward and Jonathan Putnam had land disputes with the Nurses; wealthy eastern leader Israel Porter rallied 38 neighbors to defend her.',
    takeaway: 'Accusations clearly tracked pre-existing western farming vs. eastern commercial rivalries.'
  },
  {
    id: 't5',
    year: 'Jun–Sep 1692',
    shortLabel: 'Summer 1692',
    title: 'Peak Executions: 19 Hanged, Giles Corey Pressed to Death',
    phase: 'peak',
    religiousFactor: 'Spectral evidence and fear of Satan allowed the court to convict even respected villagers.',
    economicFactor: '14 of 19 hanged were women (marginalized poor & property-linked elders); landowner Giles Corey refused to plead to protect his estate.',
    takeaway: 'Gender and economic vulnerability shaped who faced the deadliest consequences.'
  },
  {
    id: 't6',
    year: '1693',
    shortLabel: '1693',
    title: 'Trials End Suddenly as Accusations Reach Colonial Elites',
    phase: 'collapse',
    religiousFactor: 'Puritans had not abandoned Christianity — yet public trust in the trials collapsed almost overnight.',
    economicFactor: 'Once accusations threatened prominent merchants and the Governor’s own circle, colonial authorities halted the special court.',
    takeaway: 'Both the start and the end of the crisis followed social power and economic status.'
  }
];
