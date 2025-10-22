export interface FaqItem {
  q: RegExp;
  a: string;
}

// Comprehensive civic and legal knowledge base
export const civicFaq: FaqItem[] = [
  // LEGAL RIGHTS & PROCEDURES
  {
    q: /(how|where).*(file|lodge).*(fir|police)/i,
    a: "You can file an FIR at the nearest police station. There is no time limit for serious offences. Bring any evidence and a written statement; the police must register it. If refused, you can approach the SP or file under Section 156(3) CrPC with a magistrate. Legal Aid: 1800-345-0050",
  },
  {
    q: /(fundamental|constitutional).*(rights|freedom)/i,
    a: "Indian Constitution guarantees 6 fundamental rights: Right to Equality (Art 14-18), Right to Freedom (Art 19-22), Right against Exploitation (Art 23-24), Right to Freedom of Religion (Art 25-28), Cultural & Educational Rights (Art 29-30), Right to Constitutional Remedies (Art 32). For violations, approach High Court or Supreme Court.",
  },
  {
    q: /(consumer|rights|complaint|defective|product)/i,
    a: "Consumer rights under Consumer Protection Act 2019: Right to safety, information, choice, redressal, education. File complaint at consumerforum.nic.in or call 1800-11-4000. District Consumer Forum handles claims up to ₹1 crore.",
  },
  {
    q: /(rti|right.*information|transparency)/i,
    a: "RTI Act 2005 allows citizens to seek information from public authorities. Apply online at rtionline.gov.in or submit to PIO. Response within 30 days (48 hours for life/liberty). Fee: ₹10 for application, ₹2 per page for copies.",
  },
  {
    q: /(domestic|violence|dowry|harassment|cruelty)/i,
    a: "Protection of Women from Domestic Violence Act 2005 provides immediate relief. Contact Women Helpline 181, National Commission for Women 7827170170, or approach Protection Officer. File complaint at nearest police station or magistrate.",
  },
  {
    q: /(workplace|sexual|harassment|posh|icc)/i,
    a: "Sexual Harassment of Women at Workplace Act 2013 mandates Internal Complaints Committee (ICC) in every organization. Contact ICC within 3 months. External complaint to Local Committee if ICC not available. NCW helpline: 7827170170.",
  },
  {
    q: /(child|abuse|protection|pocso)/i,
    a: "POCSO Act 2012 protects children from sexual offences. Report to Child Helpline 1098 or police. Special courts handle cases. Child Welfare Committee provides support. Strict punishment for offenders.",
  },
  {
    q: /(cyber|crime|online|fraud|stalking)/i,
    a: "Report cyber crimes at cybercrime.gov.in or call 1930. IT Act 2000 covers cyber offences. Preserve evidence (screenshots, messages). Contact local cyber cell. National Cyber Crime Reporting Portal handles complaints.",
  },
  {
    q: /(property|land|dispute|encroachment)/i,
    a: "Property disputes handled by civil courts. For land records, check state's land records website. Encroachment complaints to local authority. Land acquisition disputes under Right to Fair Compensation Act 2013.",
  },
  {
    q: /(motor|vehicle|accident|insurance|claim)/i,
    a: "Motor Vehicle Act 2019 governs traffic rules. For accidents, file FIR within 24 hours. Insurance claims through Motor Accident Claims Tribunal. Helmet mandatory for two-wheelers. Drunk driving penalties increased.",
  },
  {
    q: /(labor|employment|wages|termination|rights)/i,
    a: "Labor laws protect workers' rights. Minimum wages vary by state. Unfair termination can be challenged in Labor Court. Maternity benefits under Maternity Benefit Act. EPF, ESI mandatory for eligible employees.",
  },
  {
    q: /(environment|pollution|green|climate)/i,
    a: "Environmental Protection Act 1986 protects environment. Report pollution to State Pollution Control Board. Green helpline varies by state. Climate change policies under National Action Plan on Climate Change.",
  },

  // CIVIC SERVICES & GOVERNMENT SCHEMES
  {
    q: /(aadhar|aadhaar|uid).*(update|apply|lost|correction)/i,
    a: "Aadhaar services at uidai.gov.in or nearest Aadhaar Seva Kendra. Update online for address/mobile. Biometric update requires visit. Lost Aadhaar: Download e-Aadhaar with registered mobile. Helpline: 1947.",
  },
  {
    q: /(pan|permanent.*account).*(apply|update|lost)/i,
    a: "PAN application at nsdl.co.in or utiitsl.com. Form 49A for individuals. Required documents: ID proof, address proof, photo. Lost PAN: Apply for duplicate. Update details online. Processing: 15-20 days.",
  },
  {
    q: /(passport|visa|travel).*(apply|renew|urgent)/i,
    a: "Passport services at passportindia.gov.in. Book appointment online. Required: Birth certificate, address proof, photo. Urgent passport: Tatkaal scheme (1-3 days). Police verification required for new passports.",
  },
  {
    q: /(voter|election|voting|epic)/i,
    a: "Voter registration at nvsp.in or voterportal.eci.gov.in. Form 6 for new registration. EPIC card delivery in 30 days. Check status online. Voter helpline: 1950.",
  },
  {
    q: /(ration|card|pds|food.*security)/i,
    a: "Ration card application at state's food department website. Required: Aadhaar, address proof, family details. PDS provides subsidized food grains. Check eligibility and apply online.",
  },
  {
    q: /(pension|social.*security|old.*age)/i,
    a: "Old Age Pension schemes vary by state. Central schemes: Indira Gandhi National Old Age Pension Scheme. Apply at local social welfare office. Required: Age proof, income certificate, bank account.",
  },
  {
    q: /(scholarship|education|student.*aid)/i,
    a: "Scholarship schemes: Central (scholarships.gov.in) and state-specific. Merit-based and need-based scholarships available. Apply online with required documents. Check eligibility criteria.",
  },
  {
    q: /(health|medical|insurance|ayushman)/i,
    a: "Ayushman Bharat provides health insurance up to ₹5 lakh. Check eligibility at pmjay.gov.in. State health schemes also available. Emergency medical helpline: 108.",
  },
  {
    q: /(housing|pradhan.*mantri|awas.*yojana)/i,
    a: "Pradhan Mantri Awas Yojana provides housing assistance. Apply at pmaymis.gov.in. Credit Linked Subsidy Scheme for home loans. Rural and urban schemes available.",
  },
  {
    q: /(employment|job|skill|training)/i,
    a: "Skill development through Pradhan Mantri Kaushal Vikas Yojana. Job portals: ncs.gov.in, employmentnews.gov.in. State employment exchanges provide job assistance.",
  },

  // MUNICIPAL & CIVIC SERVICES
  {
    q: /(pothole|road|repair|maintenance)/i,
    a: "Report potholes to municipal corporation or use apps like FixMyStreet. Take photos as evidence. Follow up with complaint number. Escalate if not repaired within 48 hours.",
  },
  {
    q: /(garbage|waste|swachh|cleanliness)/i,
    a: "Use Swachhata app for waste management complaints. Contact municipal sanitation department. Segregate waste as per guidelines. Report illegal dumping to authorities.",
  },
  {
    q: /(water|supply|shortage|quality)/i,
    a: "Water supply issues: Contact municipal water department. Quality complaints to health department. Water tanker booking through municipal app. Emergency water helpline varies by city.",
  },
  {
    q: /(electricity|power|outage|bill)/i,
    a: "Power outages: Contact state electricity board. Bill disputes: Approach billing office with meter reading. Online payment through discom website. Emergency helpline: 1912.",
  },
  {
    q: /(sewage|drainage|flood|waterlogging)/i,
    a: "Sewage complaints to municipal corporation. Waterlogging issues: Contact drainage department. Emergency response through disaster management cell. Take photos for evidence.",
  },

  // EMERGENCY & SAFETY
  {
    q: /(emergency|urgent|help|danger)/i,
    a: "Emergency 112 for all emergencies (police, fire, medical). Women Helpline 181, Child Helpline 1098. Keep emergency contacts saved. Stay calm and provide clear location details.",
  },
  {
    q: /(women|harass|eve|molest|sexual).*(help|helpline|support)/i,
    a: "For immediate danger, call 112. Women helpline: 181. National Commission for Women: 7827170170. One Stop Centers provide counselling, medical, and legal aid. You are not alone.",
  },
  {
    q: /(bribe|corrupt|vigilance|acb)/i,
    a: "Record details (who asked, amount, date/time). Report to Anti-Corruption Bureau (ACB) or Central Vigilance Commission (CVC) online. Preserve evidence. Whistleblower protection available.",
  },
  {
    q: /(legal.*aid|free.*legal|advocate)/i,
    a: "Free legal aid through National Legal Services Authority (NALSA). Contact District Legal Services Authority. Legal Aid Clinics in courts. Helpline: 1800-345-0050.",
  },
  {
    q: /(human.*rights|violation|discrimination)/i,
    a: "National Human Rights Commission (NHRC) handles rights violations. File complaint at nhrc.nic.in or call 1800-180-5522. State Human Rights Commissions also available.",
  },
];

export function lookupFaq(question: string): string | null {
  for (const item of civicFaq) {
    if (item.q.test(question)) return item.a;
  }
  return null;
}


