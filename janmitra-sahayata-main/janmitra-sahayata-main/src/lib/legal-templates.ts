export interface LegalTemplate {
  id: string;
  title: string;
  category: string;
  description: string;
  template: string;
  requiredDocuments: string[];
  filingInstructions: string[];
  relevantLaws: string[];
  helplines: string[];
}

export const legalTemplates: LegalTemplate[] = [
  {
    id: "fir-template",
    title: "FIR (First Information Report) Template",
    category: "criminal",
    description: "Template for filing FIR at police station for criminal offences",
    template: `FIR TEMPLATE

To,
The Station House Officer,
[Police Station Name],
[Address]

Subject: Request for registration of FIR under Section 154 CrPC

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby state that:

1. On [Date] at approximately [Time], at [Location], the following incident occurred:
   [Detailed description of the incident]

2. The accused person(s) involved:
   Name: [Name if known]
   Address: [Address if known]
   Description: [Physical description]

3. Witnesses present:
   Name: [Witness Name]
   Contact: [Phone Number]
   Address: [Address]

4. Evidence available:
   - [List any physical evidence, documents, photos, etc.]

5. I request that an FIR be registered under relevant sections of IPC and investigation be conducted.

6. I am ready to cooperate with the investigation and provide any additional information required.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]`,
    requiredDocuments: [
      "Identity proof (Aadhaar, Voter ID, etc.)",
      "Address proof",
      "Any evidence related to the incident",
      "Witness statements (if available)"
    ],
    filingInstructions: [
      "Visit the nearest police station",
      "Submit the written complaint to the Station House Officer",
      "Police must register FIR and provide a copy",
      "If refused, approach Superintendent of Police or file under Section 156(3) CrPC"
    ],
    relevantLaws: [
      "Section 154 CrPC - Information in cognizable cases",
      "Section 156 CrPC - Police officer's power to investigate",
      "Relevant sections of Indian Penal Code based on offence"
    ],
    helplines: ["Emergency: 112", "Police: 100", "Legal Aid: 1800-345-0050"]
  },
  {
    id: "consumer-complaint",
    title: "Consumer Complaint Template",
    category: "consumer",
    description: "Template for filing consumer complaint for defective products or services",
    template: `CONSUMER COMPLAINT TEMPLATE

To,
The President,
District Consumer Disputes Redressal Commission,
[District Name]

Subject: Complaint under Consumer Protection Act 2019

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby file this complaint against:

OPPOSITE PARTY:
Name: [Company/Service Provider Name]
Address: [Address]
Contact: [Phone/Email]

COMPLAINT DETAILS:

1. I purchased/availed the following product/service:
   Product/Service: [Description]
   Date of Purchase: [Date]
   Amount Paid: ₹[Amount]
   Invoice/Bill No: [Number]

2. The product/service has the following defects/deficiencies:
   [Detailed description of the problem]

3. I have suffered the following loss/inconvenience:
   [Describe the loss suffered]

4. I have made the following efforts to resolve the issue:
   [List all attempts made to contact the opposite party]

5. RELIEF SOUGHT:
   - Replacement/repair of the product
   - Refund of the amount paid
   - Compensation for mental agony and harassment
   - Cost of litigation

6. JURISDICTION:
   This Commission has jurisdiction as the cause of action arose within your jurisdiction.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]

ENCLOSURES:
- Copy of invoice/bill
- Photographs of defective product
- Correspondence with opposite party
- Any other relevant documents`,
    requiredDocuments: [
      "Original invoice/bill",
      "Product warranty card (if any)",
      "Photographs of defective product",
      "Correspondence with seller/service provider",
      "Identity proof",
      "Address proof"
    ],
    filingInstructions: [
      "File complaint at District Consumer Forum for claims up to ₹1 crore",
      "Pay court fee as per prescribed rates",
      "Submit original documents with copies",
      "Attend hearing when called"
    ],
    relevantLaws: [
      "Consumer Protection Act 2019",
      "Section 2(1)(c) - Definition of consumer",
      "Section 2(1)(g) - Definition of defect",
      "Section 2(1)(j) - Definition of deficiency"
    ],
    helplines: ["Consumer Helpline: 1800-11-4000", "National Consumer Helpline: 1915"]
  },
  {
    id: "rti-application",
    title: "RTI Application Template",
    category: "transparency",
    description: "Template for filing Right to Information application",
    template: `RTI APPLICATION TEMPLATE

To,
The Public Information Officer,
[Department Name],
[Office Address]

Subject: Application under Right to Information Act 2005

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby request the following information under Section 6(1) of the Right to Information Act 2005:

INFORMATION SOUGHT:

1. [Specific information requested - be precise and clear]

2. [Additional information if any]

3. [Any other related information]

Please provide the information in the following format:
- [Specify format if required]

I am an Indian citizen and the information sought is not exempted under Section 8 of the RTI Act.

I am ready to pay the prescribed fee for the information.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]
Email: [Email Address]

ENCLOSURE:
- Demand draft/postal order of ₹10/- (if not paying in cash)`,
    requiredDocuments: [
      "Identity proof (Aadhaar, Voter ID, etc.)",
      "Address proof",
      "Demand draft/postal order of ₹10/- (if not paying in cash)"
    ],
    filingInstructions: [
      "Submit application to Public Information Officer of the concerned department",
      "Pay fee of ₹10 for application",
      "Additional fee of ₹2 per page for copies",
      "Response within 30 days (48 hours for life/liberty matters)"
    ],
    relevantLaws: [
      "Right to Information Act 2005",
      "Section 6 - Request for obtaining information",
      "Section 7 - Disposal of request",
      "Section 8 - Exemption from disclosure"
    ],
    helplines: ["RTI Helpline: 1800-11-4000", "Central Information Commission: 011-24622494"]
  },
  {
    id: "domestic-violence-complaint",
    title: "Domestic Violence Complaint Template",
    category: "women-rights",
    description: "Template for filing complaint under Protection of Women from Domestic Violence Act",
    template: `DOMESTIC VIOLENCE COMPLAINT TEMPLATE

To,
The Protection Officer,
[District Name]

Subject: Complaint under Protection of Women from Domestic Violence Act 2005

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby file this complaint against:

RESPONDENT (Accused):
Name: [Name of accused]
Relationship: [Husband/Father/Brother/etc.]
Address: [Address]
Contact: [Phone Number]

COMPLAINT DETAILS:

1. I am the [relationship] of the respondent and have been subjected to domestic violence as defined under Section 3 of the Act.

2. The acts of domestic violence include:
   - Physical abuse: [Describe incidents]
   - Verbal abuse: [Describe incidents]
   - Emotional abuse: [Describe incidents]
   - Economic abuse: [Describe incidents]

3. Timeline of incidents:
   [List dates and details of specific incidents]

4. Witnesses to the incidents:
   Name: [Witness Name]
   Contact: [Phone Number]
   Address: [Address]

5. Evidence available:
   - Medical reports (if any)
   - Photographs of injuries
   - Audio/video recordings
   - Messages/emails

6. RELIEF SOUGHT:
   - Protection order under Section 18
   - Residence order under Section 19
   - Monetary relief under Section 20
   - Custody order under Section 21
   - Compensation order under Section 22

7. I fear for my safety and the safety of my children (if any).

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]

ENCLOSURES:
- Medical reports
- Photographs
- Any other evidence`,
    requiredDocuments: [
      "Identity proof",
      "Address proof",
      "Medical reports (if any)",
      "Photographs of injuries",
      "Witness statements",
      "Any other evidence"
    ],
    filingInstructions: [
      "File complaint with Protection Officer or Magistrate",
      "Can also approach police station",
      "Application can be filed by aggrieved person or any person on her behalf",
      "No court fee required"
    ],
    relevantLaws: [
      "Protection of Women from Domestic Violence Act 2005",
      "Section 3 - Definition of domestic violence",
      "Section 12 - Application to Magistrate",
      "Section 18 - Protection orders"
    ],
    helplines: ["Women Helpline: 181", "NCW: 7827170170", "Emergency: 112"]
  },
  {
    id: "workplace-harassment-complaint",
    title: "Workplace Sexual Harassment Complaint Template",
    category: "women-rights",
    description: "Template for filing complaint under Sexual Harassment of Women at Workplace Act",
    template: `WORKPLACE SEXUAL HARASSMENT COMPLAINT TEMPLATE

To,
The Chairperson,
Internal Complaints Committee (ICC),
[Organization Name]

Subject: Complaint under Sexual Harassment of Women at Workplace Act 2013

Respected Madam/Sir,

I, [Your Full Name], aged [Age], employee ID [ID], working as [Designation] in [Department], contact number [Phone], hereby file this complaint against:

RESPONDENT (Accused):
Name: [Name of accused]
Designation: [Position]
Department: [Department]
Employee ID: [ID]

COMPLAINT DETAILS:

1. I have been subjected to sexual harassment at the workplace as defined under Section 2(n) of the Act.

2. The incidents of sexual harassment include:
   [Detailed description of each incident with dates, times, and locations]

3. Timeline of incidents:
   [List specific dates and details]

4. Witnesses to the incidents:
   Name: [Witness Name]
   Designation: [Position]
   Contact: [Phone Number]

5. Evidence available:
   - Emails/messages
   - CCTV footage
   - Witness statements
   - Any other evidence

6. Impact on me:
   [Describe the physical, emotional, and professional impact]

7. Previous complaints (if any):
   [Mention any previous complaints made]

8. RELIEF SOUGHT:
   - Transfer of respondent
   - Disciplinary action against respondent
   - Compensation for mental trauma
   - Any other appropriate relief

9. I request that this complaint be investigated as per the provisions of the Act and the organization's policy.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Employee ID: [ID]
Contact: [Phone Number]

ENCLOSURES:
- Supporting documents
- Evidence materials
- Witness statements`,
    requiredDocuments: [
      "Employee ID card",
      "Evidence of harassment (emails, messages, etc.)",
      "Witness statements",
      "Medical reports (if any)",
      "Any other supporting documents"
    ],
    filingInstructions: [
      "File complaint with Internal Complaints Committee within 3 months",
      "If ICC not available, approach Local Committee",
      "Complaint can be filed in writing or orally",
      "ICC must complete inquiry within 90 days"
    ],
    relevantLaws: [
      "Sexual Harassment of Women at Workplace Act 2013",
      "Section 2(n) - Definition of sexual harassment",
      "Section 9 - Complaint mechanism",
      "Section 11 - Inquiry into complaint"
    ],
    helplines: ["NCW: 7827170170", "Women Helpline: 181", "Emergency: 112"]
  },
  {
    id: "property-dispute-complaint",
    title: "Property Dispute Complaint Template",
    category: "property",
    description: "Template for filing complaint regarding property disputes, encroachment, or land rights",
    template: `PROPERTY DISPUTE COMPLAINT TEMPLATE

To,
The Tehsildar/Sub-Divisional Magistrate,
[District Name], [State]

Subject: Complaint regarding property dispute/encroachment at [Location]

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby file this complaint regarding a property dispute:

PROPERTY DETAILS:
- Property Address: [Complete address of the property]
- Survey Number/Khasra Number: [Number]
- Area: [Area in sq. ft./sq. mts]
- Ownership Documents: [Details of ownership proof]

DISPUTE DETAILS:
1. Nature of Dispute: [Encroachment/Land grabbing/Boundary dispute/etc.]

2. Description of the issue:
   [Detailed description of the dispute, when it started, parties involved]

3. Parties involved in the dispute:
   - Respondent 1: Name: [Name], Address: [Address], Contact: [Phone]
   - Respondent 2: [If applicable]

4. Evidence available:
   - Ownership documents
   - Previous court orders (if any)
   - Photographs of the property
   - Witness statements
   - Revenue records

5. Previous attempts to resolve:
   [List any previous attempts made to resolve the dispute]

6. RELIEF SOUGHT:
   - Removal of encroachment
   - Restoration of possession
   - Damages for unauthorized use
   - Permanent injunction
   - Any other relief deemed fit

7. I request that this complaint be investigated and necessary action be taken under the relevant laws.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]

ENCLOSURES:
- Copy of ownership documents
- Photographs
- Revenue records
- Any other relevant documents`,
    requiredDocuments: [
      "Ownership documents (sale deed, patta, etc.)",
      "Revenue records",
      "Identity proof",
      "Address proof",
      "Photographs of the property",
      "Witness statements (if available)"
    ],
    filingInstructions: [
      "File complaint with local Tehsildar or Revenue authorities",
      "Can also approach Civil Court for injunction",
      "Contact local police if there is threat or violence",
      "Keep all original documents safe"
    ],
    relevantLaws: [
      "Indian Easements Act 1882",
      "Registration Act 1908",
      "Right to Fair Compensation and Transparency in Land Acquisition Act 2013",
      "Local revenue laws"
    ],
    helplines: ["Local Tehsildar Office", "State Revenue Department", "Legal Aid: 1800-345-0050"]
  },
  {
    id: "employment-termination-complaint",
    title: "Unfair Termination Complaint Template",
    category: "employment",
    description: "Template for filing complaint against unfair or illegal termination of employment",
    template: `UNFAIR TERMINATION COMPLAINT TEMPLATE

To,
The Labour Commissioner,
[District/State Name]

Subject: Complaint against unfair termination of employment

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby file this complaint against unfair termination of my employment:

EMPLOYMENT DETAILS:
- Employer Name: [Company/Organization Name]
- Employer Address: [Complete address]
- My Designation: [Job title/position]
- Date of Joining: [Date]
- Date of Termination: [Date]
- Last drawn salary: ₹[Amount per month]

TERMINATION DETAILS:
1. Reason given for termination: [Reason provided by employer]

2. Actual reason (suspected): [If different from stated reason]

3. Notice period served: [Yes/No, details]

4. Final settlement received: [Amount received, if any]

5. Outstanding dues:
   - Salary for [period]: ₹[Amount]
   - Gratuity: ₹[Amount]
   - Leave encashment: ₹[Amount]
   - Other benefits: [Details]

6. Violation of labor laws:
   [Specify which laws were violated - Industrial Disputes Act, etc.]

7. RELIEF SOUGHT:
   - Reinstatement in employment
   - Payment of outstanding dues
   - Compensation for unfair termination
   - Any other relief

8. I request that this complaint be investigated and appropriate action be taken.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]

ENCLOSURES:
- Appointment letter
- Termination letter
- Salary slips
- Any correspondence with employer
- Identity proof`,
    requiredDocuments: [
      "Appointment letter",
      "Termination letter",
      "Salary slips for last 3 months",
      "Identity proof (Aadhaar, PAN)",
      "Any correspondence with employer",
      "Service certificate (if available)"
    ],
    filingInstructions: [
      "File complaint with Labour Commissioner/Inspector",
      "Can approach Labour Court for redressal",
      "Keep all employment records safe",
      "Seek legal aid if needed"
    ],
    relevantLaws: [
      "Industrial Disputes Act 1947",
      "Payment of Gratuity Act 1972",
      "Minimum Wages Act 1948",
      "Payment of Wages Act 1936"
    ],
    helplines: ["Labour Commissioner Office", "State Labour Department", "Legal Aid: 1800-345-0050"]
  },
  {
    id: "maintenance-application",
    title: "Maintenance Application Template",
    category: "family",
    description: "Template for applying for maintenance under various family laws",
    template: `MAINTENANCE APPLICATION TEMPLATE

To,
The Family Court/Matrimonial Court,
[District Name]

Subject: Application for grant of maintenance under Section 125 CrPC / Hindu Marriage Act

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby file this application for grant of maintenance against:

RESPONDENT:
Name: [Husband's/Parent's Full Name]
Address: [Complete address]
Contact: [Phone Number]

APPLICATION DETAILS:

1. Relationship with Respondent: [Wife/Husband/Child/Parent]

2. Marriage Details (if applicable):
   - Date of Marriage: [Date]
   - Place of Marriage: [Place]
   - Marriage Certificate Number: [Number]

3. Children Details (if applicable):
   - Child 1: Name: [Name], Age: [Age], Studying at: [School]
   - Child 2: [Details if applicable]

4. Respondent's Income and Assets:
   - Monthly Income: ₹[Amount]
   - Assets/Properties: [Details]
   - Employment: [Job details]

5. Applicant's Financial Condition:
   - Monthly Income: ₹[Amount] (if any)
   - Dependents: [Number and details]
   - Unable to maintain myself due to: [Reasons]

6. Previous Maintenance Applications: [Details if any]

7. RELIEF SOUGHT:
   - Monthly maintenance of ₹[Amount] for myself
   - Monthly maintenance of ₹[Amount] for each child
   - Litigation costs
   - Any other relief

8. GROUNDS:
   - Respondent has neglected/refused to maintain me
   - Respondent has sufficient means to pay maintenance
   - I am unable to maintain myself

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]

ENCLOSURES:
- Marriage certificate
- Birth certificates of children
- Income proof of respondent
- Bank statements
- Any previous court orders`,
    requiredDocuments: [
      "Marriage certificate",
      "Birth certificates of children",
      "Income proof of respondent",
      "Bank statements",
      "Address proof",
      "Identity proof"
    ],
    filingInstructions: [
      "File application in Family Court",
      "Pay required court fees",
      "Serve notice to respondent",
      "Attend court hearings"
    ],
    relevantLaws: [
      "Section 125 CrPC",
      "Hindu Marriage Act 1955",
      "Hindu Adoption and Maintenance Act 1956",
      "Protection of Women from Domestic Violence Act 2005"
    ],
    helplines: ["Family Court", "Women Helpline: 181", "Legal Aid: 1800-345-0050"]
  },
  {
    id: "motor-accident-claim",
    title: "Motor Accident Claim Template",
    category: "motor-vehicle",
    description: "Template for filing claim for compensation in motor accident cases",
    template: `MOTOR ACCIDENT CLAIM TEMPLATE

To,
The Motor Accident Claims Tribunal,
[District Name]

Subject: Claim petition for compensation in motor accident case

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby file this claim petition for compensation arising out of motor accident:

ACCIDENT DETAILS:
- Date of Accident: [Date]
- Time of Accident: [Time]
- Place of Accident: [Complete address]
- Police Station: [Name where FIR was lodged]
- FIR Number: [Number] dated [Date]

INJURIES/PROPERTY DAMAGE:
1. Nature of Injuries: [Description of injuries sustained]
2. Medical Treatment: [Hospitals visited, treatment received]
3. Disability (if any): [Permanent/temporary, percentage]
4. Property Damage: [Vehicle/other property damaged]

RESPONDENT DETAILS:
1. Owner of Vehicle: Name: [Name], Address: [Address]
2. Driver of Vehicle: Name: [Name], License Number: [Number]
3. Insurance Company: [Name], Policy Number: [Number]

CLAIM DETAILS:
1. Medical Expenses: ₹[Amount]
2. Loss of Income: ₹[Amount] per month for [months]
3. Pain and Suffering: ₹[Amount]
4. Property Damage: ₹[Amount]
5. Future Medical Expenses: ₹[Amount]
6. Loss of Earning Capacity: ₹[Amount]
7. Transportation Costs: ₹[Amount]
8. Other Expenses: ₹[Amount]

TOTAL COMPENSATION CLAIMED: ₹[Total Amount]

9. I request that compensation be awarded as per the Motor Vehicles Act 2019.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]

ENCLOSURES:
- FIR copy
- Medical reports and bills
- Income proof
- Driving license copy
- Insurance policy copy
- Vehicle registration certificate
- Photographs of accident site
- Witness statements`,
    requiredDocuments: [
      "FIR copy",
      "Medical reports and bills",
      "Income certificates",
      "Driving license copy",
      "Insurance policy copy",
      "Vehicle documents",
      "Accident photographs",
      "Witness statements"
    ],
    filingInstructions: [
      "File claim within 6 months of accident",
      "Approach Motor Accident Claims Tribunal",
      "Serve notice to insurance company",
      "Attend tribunal hearings"
    ],
    relevantLaws: [
      "Motor Vehicles Act 2019",
      "Section 166 - Application for compensation",
      "Section 168 - Claims tribunal",
      "Workmen's Compensation Act 1923 (for work accidents)"
    ],
    helplines: ["Motor Accident Claims Tribunal", "Insurance Company", "Police Station", "Emergency: 112"]
  },
  {
    id: "cyber-crime-complaint",
    title: "Cyber Crime Complaint Template",
    category: "cyber",
    description: "Template for filing complaint regarding cyber crimes like online fraud, harassment, etc.",
    template: `CYBER CRIME COMPLAINT TEMPLATE

To,
The Officer In-charge,
Cyber Crime Police Station,
[City/District Name]

Subject: Complaint regarding cyber crime under IT Act 2000

Respected Sir/Madam,

I, [Your Full Name], aged [Age], resident of [Your Address], contact number [Phone], hereby lodge this complaint regarding cyber crime:

INCIDENT DETAILS:
1. Date of Incident: [Date]
2. Time of Incident: [Time]
3. Platform/Website: [Name/URL]
4. Type of Cyber Crime: [Hacking/Fraud/Harassment/Defamation/etc.]

5. Description of Incident:
   [Detailed description of what happened, step by step]

SUSPECTED ACCUSED:
1. Name: [If known]
2. Username/Email/Phone: [Details]
3. IP Address: [If known]
4. Social Media Profile: [Links]

EVIDENCE COLLECTED:
1. Screenshots: [Description]
2. Emails/Messages: [Details]
3. Transaction Records: [Bank statements, payment proofs]
4. URLs/Links: [Suspicious links]
5. Device Information: [Phone/laptop details]

FINANCIAL LOSS (if applicable):
- Amount Lost: ₹[Amount]
- Transaction Details: [UTR, date, time]
- Bank Account Details: [Affected account]

IMPACT ON ME:
[Describe the mental, financial, or other impact suffered]

LEGAL PROVISIONS VIOLATED:
- Section 66A: Sending offensive messages
- Section 66C: Identity theft
- Section 66D: Cheating by personation
- Section 66E: Violation of privacy
- Section 67: Publishing obscene material
- Other sections: [Specify]

RELIEF SOUGHT:
- Investigation and arrest of accused
- Recovery of lost money
- Blocking of fraudulent websites/accounts
- Any other relief

I request that this complaint be registered and investigated promptly.

Date: [Date]
Place: [Place]

Signature: [Your Signature]
Name: [Your Full Name]
Contact: [Phone Number]
Email: [Email Address]

ENCLOSURES:
- Screenshots and evidence
- Transaction records
- Any correspondence
- Identity proof`,
    requiredDocuments: [
      "Screenshots of evidence",
      "Transaction records/bank statements",
      "Emails/messages (with headers)",
      "Identity proof",
      "Any police reports (if filed elsewhere)"
    ],
    filingInstructions: [
      "File FIR at nearest police station",
      "Approach Cyber Crime Police Station",
      "Report online at cybercrime.gov.in",
      "Preserve all digital evidence",
      "Don't delete any evidence"
    ],
    relevantLaws: [
      "Information Technology Act 2000",
      "Section 66A - Punishment for sending offensive messages",
      "Section 66C - Punishment for identity theft",
      "Section 66D - Punishment for cheating by personation",
      "Indian Penal Code sections for criminal offenses"
    ],
    helplines: ["Cyber Crime Helpline: 1930", "National Cyber Crime Reporting Portal", "Local Police: 100"]
  }
];

export function getTemplatesByCategory(category: string): LegalTemplate[] {
  return legalTemplates.filter(template => template.category === category);
}

export function getTemplateById(id: string): LegalTemplate | undefined {
  return legalTemplates.find(template => template.id === id);
}

export function searchTemplates(query: string): LegalTemplate[] {
  const searchTerm = query.toLowerCase();
  return legalTemplates.filter(template => 
    template.title.toLowerCase().includes(searchTerm) ||
    template.description.toLowerCase().includes(searchTerm) ||
    template.category.toLowerCase().includes(searchTerm)
  );
}
