/*
  SDO San Pedro City — Organizational Chart Data
  Each person: id, employeeNo, name, position, division, office, section, reportsTo, order.
  `reportsTo` must match another person's id. Use null for the top-level leader.
*/
window.ORG_CHART_DATA = {
  organization: "Schools Division Office of San Pedro City",
  title: "Organizational Chart",
  divisions: [
    {
      id: "OSDS",
      name: "Office of the Schools Division Superintendent",
      shortName: "OSDS",
      offices: [
        {
          id: "ADMIN",
          name: "Administrative Services",
          sections: [
            { id: "PERSONNEL", name: "Personnel Section" },
            { id: "SUPPLY", name: "Property and Supply Section" },
            { id: "RECORDS", name: "Record Section" },
            { id: "CASH", name: "Cash Section" },
            { id: "PROCUREMENT", name: "Procurement Section" },
            { id: "GENERAL-SERVICES", name: "General Services" }
          ]
        },
        {
          id: "FINANCE",
          name: "Finance",
          sections: [
            { id: "ACCOUNTING", name: "Accounting Section" },
            { id: "BUDGET", name: "Budget Section" }
          ]
        },
        { id: "LEGAL", name: "Legal Unit", sections: [] },
        { id: "ICT", name: "Information and Communication Technology Unit", sections: [] }
      ]
    },
    {
      id: "SGOD",
      name: "School Governance and Operations Division",
      shortName: "SGOD",
      offices: [
        { id: "SGOD-LEAD", name: "SGOD Chief Office", sections: [] },
        { id: "SMME", name: "School Management Monitoring and Evaluation Section", sections: [] },
        { id: "HRD", name: "HRD - Human Resource Development", sections: [] },
        { id: "DRRM", name: "DRRM Section", sections: [] },
        { id: "EDUC-FAC", name: "Education Facilities", sections: [] },
        { id: "SCHOOL-HEALTH", name: "School Health", sections: [
          { id: "DENTAL", name: "Dental" },
          { id: "NURSING", name: "Nursing" }
        ] },
        { id: "SOC-MOB", name: "Social Mobilization and Networking", sections: [] },
        { id: "PLANNING-RESEARCH", name: "Planning and Research", sections: [] }
      ]
    },
    {
      id: "CID",
      name: "Curriculum Implementation Division",
      shortName: "CID",
      offices: [
        { id: "EPS", name: "Education Program Supervisor", sections: [] },
        { id: "PSDS", name: "Public Schools District Supervisor", sections: [] },
        { id: "ALS", name: "Alternative Learning System", sections: [] },
        { id: "LEARNING-RES", name: "Learning Resource Management Section", sections: [] }
      ]
    }
  ],
  personnel: [
    // OSDS — Leadership (SDS & ASDS Offices)
    { id: "4253475", employeeNo: "4253475", name: "PHILLIP B. GALLENDEZ", position: "OIC - Schools Division Superintendent", division: "OSDS", office: "LEADERSHIP", section: "", reportsTo: null, order: 1 },
    { id: "6466229", employeeNo: "6466229", name: "FERNAN JOSEPH D. ALFONSO", position: "Administrative Assistant III", division: "OSDS", office: "LEADERSHIP", section: "", reportsTo: "4253475", order: 2 },
    { id: "6519581", employeeNo: "6519581", name: "PAMELA M. OLIVENZA", position: "Administrative Assistant I", division: "OSDS", office: "LEADERSHIP", section: "", reportsTo: "4253475", order: 3 },
    { id: "1000035", employeeNo: "1000035", name: "CARLO P. MAGO", position: "Driver - MOOE", division: "OSDS", office: "LEADERSHIP", section: "", reportsTo: "4253475", order: 4 },
    { id: "6519576", employeeNo: "6519576", name: "CHRISTOPHER JOHN C. TABRILLA", position: "Administrative Aide VI", division: "OSDS", office: "LEADERSHIP", section: "", reportsTo: "4253475", order: 5 },
    { id: "6459306", employeeNo: "6459306", name: "MARVIN O. DEFANTE", position: "Administrative Aide IV", division: "OSDS", office: "LEADERSHIP", section: "", reportsTo: "4253475", order: 6 },

    // OSDS — Legal Unit & ICT Unit
    { id: "6458826", employeeNo: "6458826", name: "SHEILA MAE D. LAUDE", position: "Attorney III", division: "OSDS", office: "LEGAL", section: "", reportsTo: "4253475", order: 1 },
    { id: "6458806", employeeNo: "6458806", name: "GIZELLE E. CABREJAS", position: "Legal Assistant I", division: "OSDS", office: "LEGAL", section: "", reportsTo: "6458826", order: 2 },
    { id: "6459308", employeeNo: "6459308", name: "LYKA JANE A. LEOSALA", position: "Information Technology Officer I", division: "OSDS", office: "ICT", section: "", reportsTo: "4253475", order: 1 },

    // OSDS — Administrative Services: General Services
    { id: "6404524", employeeNo: "6404524", name: "PAUL JEREMY I. AGUJA", position: "Administrative Officer V", division: "OSDS", office: "ADMIN", section: "GENERAL-SERVICES", reportsTo: "4253475", order: 1 },
    { id: "6459301", employeeNo: "6459301", name: "LOIDA GRACE B. ALARCON", position: "Administrative Assistant II", division: "OSDS", office: "ADMIN", section: "GENERAL-SERVICES", reportsTo: "6404524", order: 2 },
    { id: "6472858", employeeNo: "6472858", name: "ADRIAN GERALD JAMES O. VICENCIO", position: "Administrative Aide VI", division: "OSDS", office: "ADMIN", section: "GENERAL-SERVICES", reportsTo: "6404524", order: 3 },
    { id: "6464868", employeeNo: "6464868", name: "JAYPEE Q. JASA", position: "Administrative Aide I", division: "OSDS", office: "ADMIN", section: "GENERAL-SERVICES", reportsTo: "6404524", order: 4 },
    { id: "6472855", employeeNo: "6472855", name: "MARLON P. METRAN", position: "Administrative Aide I", division: "OSDS", office: "ADMIN", section: "GENERAL-SERVICES", reportsTo: "6404524", order: 5 },

    // OSDS — Administrative Services: Personnel Section
    { id: "4569779", employeeNo: "4569779", name: "LORINA B. JURADA", position: "Administrative Officer IV", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4253475", order: 1 },
    { id: "6404953", employeeNo: "6404953", name: "NERIE VIEN C. ECHON", position: "Administrative Officer II", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4569779", order: 2 },
    { id: "6458809", employeeNo: "6458809", name: "MARY KRIS ANNE B. CAJANO", position: "Administrative Assistant III", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4569779", order: 3 },
    { id: "6458804", employeeNo: "6458804", name: "MICHAEL ANGELO S. MORESCA", position: "Administrative Assistant III", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4569779", order: 4 },
    { id: "6467340", employeeNo: "6467340", name: "MA THERESA D. MARQUEZ", position: "Administrative Assistant III", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4569779", order: 5 },
    { id: "6397830", employeeNo: "6397830", name: "MICHELLE G. RENDORA", position: "Administrative Assistant III", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4569779", order: 6 },
    { id: "6519579", employeeNo: "6519579", name: "ABIGAIL A. OLIVENZA", position: "Administrative Assistant III", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4569779", order: 7 },
    { id: "6519582", employeeNo: "6519582", name: "EMELLOU S. ORIBIA", position: "Administrative Aide VI", division: "OSDS", office: "ADMIN", section: "PERSONNEL", reportsTo: "4569779", order: 8 },

    // OSDS — Administrative Services: Property and Supply Section
    { id: "5485802", employeeNo: "5485802", name: "CHRISTOPER E. COMIA", position: "Administrative Officer IV", division: "OSDS", office: "ADMIN", section: "SUPPLY", reportsTo: "4253475", order: 1 },
    { id: "6459299", employeeNo: "6459299", name: "DANIEL M. DAITOL", position: "Administrative Assistant III", division: "OSDS", office: "ADMIN", section: "SUPPLY", reportsTo: "5485802", order: 2 },
    { id: "6523050", employeeNo: "6523050", name: "ELJOHN S. BELETA", position: "Administrative Aide VI", division: "OSDS", office: "ADMIN", section: "SUPPLY", reportsTo: "5485802", order: 3 },

    // OSDS — Administrative Services: Record Section
    { id: "5909780", employeeNo: "5909780", name: "ANNRA T. ELEN", position: "Administrative Officer IV", division: "OSDS", office: "ADMIN", section: "RECORDS", reportsTo: "4253475", order: 1 },
    { id: "6465358", employeeNo: "6465358", name: "EDWIN JOSEPH B. DE PERALTA", position: "Administrative Aide VI", division: "OSDS", office: "ADMIN", section: "RECORDS", reportsTo: "5909780", order: 2 },

    // OSDS — Administrative Services: Cash Section
    { id: "4360172", employeeNo: "4360172", name: "MA CRISTINA N. PACIA", position: "Administrative Officer IV", division: "OSDS", office: "ADMIN", section: "CASH", reportsTo: "4253475", order: 1 },
    { id: "6459305", employeeNo: "6459305", name: "KRISTINE KATE R. AGUILAR", position: "Administrative Aide VI", division: "OSDS", office: "ADMIN", section: "CASH", reportsTo: "4360172", order: 2 },

    // OSDS — Administrative Services: Procurement Section
    { id: "6404956", employeeNo: "6404956", name: "SARAH LYNNE G. DELA CRUZ", position: "Administrative Officer IV", division: "OSDS", office: "ADMIN", section: "PROCUREMENT", reportsTo: "4253475", order: 1 },
    { id: "6466198", employeeNo: "6466198", name: "ARCEL F. SOPEÑA", position: "Administrative Officer II", division: "OSDS", office: "ADMIN", section: "PROCUREMENT", reportsTo: "6404956", order: 2 },

    // OSDS — Finance: Accounting Section
    { id: "6523051", employeeNo: "6523051", name: "ANDREA L. MATUNDAN", position: "Accountant III", division: "OSDS", office: "FINANCE", section: "ACCOUNTING", reportsTo: "4253475", order: 1 },
    { id: "6459605", employeeNo: "6459605", name: "JESSA M. FIEDALAN", position: "Administrative Assistant III", division: "OSDS", office: "FINANCE", section: "ACCOUNTING", reportsTo: "6523051", order: 2 },
    { id: "6471110", employeeNo: "6471110", name: "CRISTAL O. JOSUE", position: "Administrative Assistant III", division: "OSDS", office: "FINANCE", section: "ACCOUNTING", reportsTo: "6523051", order: 3 },
    { id: "6475363", employeeNo: "6475363", name: "CHARLYN JOY N. VALDERRAMA", position: "Administrative Assistant II", division: "OSDS", office: "FINANCE", section: "ACCOUNTING", reportsTo: "6523051", order: 4 },
    { id: "6471111", employeeNo: "6471111", name: "ARLENE R. ANGELES", position: "Administrative Aide VI", division: "OSDS", office: "FINANCE", section: "ACCOUNTING", reportsTo: "6523051", order: 5 },

    // OSDS — Finance: Budget Section
    { id: "0005794", employeeNo: "0005794", name: "CAROLINA B. ALCANTARA", position: "Administrative Officer V", division: "OSDS", office: "FINANCE", section: "BUDGET", reportsTo: "4253475", order: 1 },
    { id: "6468178", employeeNo: "6468178", name: "BABY HAZEL ANN D. PERFAS", position: "Administrative Assistant III", division: "OSDS", office: "FINANCE", section: "BUDGET", reportsTo: "0005794", order: 2 },
    { id: "6519578", employeeNo: "6519578", name: "ASHNIE HAYA A. PAPANDAYAN", position: "Administrative Aide VI", division: "OSDS", office: "FINANCE", section: "BUDGET", reportsTo: "0005794", order: 3 },

    // CID — Education Program Supervisors
    { id: "4167298", employeeNo: "4167298", name: "CRISPENIANA P. BAUYON", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 1 },
    { id: "0006248", employeeNo: "0006248", name: "ERNESTO C. CABERTE JR.", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 2 },
    { id: "4267890", employeeNo: "4267890", name: "REGINAL G. GRAFIL", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 3 },
    { id: "4265330", employeeNo: "4265330", name: "MARIA BELYNDA L. LALLABBAN", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 4 },
    { id: "4177257-eps", employeeNo: "4177257", name: "MARITES R. RAMIREZ", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 5 },
    { id: "4364184", employeeNo: "4364184", name: "ASHER H. PASCO", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 6 },
    { id: "4239981", employeeNo: "4239981", name: "NIDA C. SANTOS", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 7 },
    { id: "4645662", employeeNo: "4645662", name: "CHARINA C. SUYAO", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 8 },
    { id: "5499944", employeeNo: "5499944", name: "RICKY P. TORRENUEVA", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 9 },
    { id: "4246363", employeeNo: "4246363", name: "LAILYN C. VINZON", position: "Education Program Supervisor", division: "CID", office: "EPS", section: "", reportsTo: "4253475", order: 10 },

    // CID — Public Schools District Supervisors
    { id: "4401488", employeeNo: "4401488", name: "EMELINDA O. AMIL", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 1 },
    { id: "6382031", employeeNo: "6382031", name: "SHIRLEY J. BRITOS", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 2 },
    { id: "4253275", employeeNo: "4253275", name: "EMMA E. CARRILLO", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 3 },
    { id: "4459552", employeeNo: "4459552", name: "RAINIEL VICTOR M. CRISOLOGO", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 4 },
    { id: "4423948", employeeNo: "4423948", name: "ROSALIE M. MABALE", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 5 },
    { id: "4428856", employeeNo: "4428856", name: "VENANCIO T. MIRASOL JR.", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 6 },
    { id: "4560318", employeeNo: "4560318", name: "MERLINA J. PLACINO", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 7 },
    { id: "4177257-psds", employeeNo: "4177257", name: "REGINA N. RAMIREZ", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 8 },
    { id: "4360263", employeeNo: "4360263", name: "JOHN DANIEL P. TEC", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 9 },
    { id: "4184290", employeeNo: "4184290", name: "LUCIA F. TOLENTINO", position: "Public Schools District Supervisor", division: "CID", office: "PSDS", section: "", reportsTo: "4253475", order: 10 },

    // CID — Alternative Learning System & Learning Resource Management
    { id: "4648268", employeeNo: "4648268", name: "APRIL CLAIRE P. MANLANGIT", position: "Education Program Specialist II", division: "CID", office: "ALS", section: "", reportsTo: "4253475", order: 1 },
    { id: "4650404", employeeNo: "4650404", name: "ROWENA JUNE B. MIRONDO", position: "Education Program Specialist II", division: "CID", office: "ALS", section: "", reportsTo: "4253475", order: 2 },
    { id: "6519580", employeeNo: "6519580", name: "URAYJAN M. BORLAZA", position: "Project Development Officer II", division: "CID", office: "LEARNING-RES", section: "", reportsTo: "4253475", order: 1 },
    { id: "6459296", employeeNo: "6459296", name: "CARL ANTHONY B. ALORA", position: "Librarian II", division: "CID", office: "LEARNING-RES", section: "", reportsTo: "4253475", order: 2 },

    // SGOD — Chief Office
    { id: "4645589", employeeNo: "4645589", name: "FREDERICK G. BYRD JR", position: "Chief Education Supervisor", division: "SGOD", office: "SGOD-LEAD", section: "", reportsTo: "4253475", order: 1 },
    { id: "4130587", employeeNo: "4130587", name: "VIVIAN L. PETRASANTA", position: "Education Program Supervisor", division: "SGOD", office: "SGOD-LEAD", section: "", reportsTo: "4645589", order: 2 },

    // SGOD — Units & Sections
    { id: "4460121", employeeNo: "4460121", name: "LAURENCE E. PARTO", position: "Senior Education Program Specialist", division: "SGOD", office: "SMME", section: "", reportsTo: "4645589", order: 1 },
    { id: "6317489", employeeNo: "6317489", name: "ORIMAR M. GUAB-DAGANDAN", position: "Senior Education Program Specialist", division: "SGOD", office: "HRD", section: "", reportsTo: "4645589", order: 1 },
    { id: "6313312", employeeNo: "6313312", name: "JEROME Q. JASA", position: "Project Development Officer II", division: "SGOD", office: "DRRM", section: "", reportsTo: "4645589", order: 1 },
    { id: "6460131", employeeNo: "6460131", name: "SHERWIN P. SANTOS", position: "Engineer III", division: "SGOD", office: "EDUC-FAC", section: "", reportsTo: "4645589", order: 1 },
    { id: "4569589", employeeNo: "4569589", name: "MARYROSE S. AGUILAR", position: "Senior Education Program Specialist", division: "SGOD", office: "SOC-MOB", section: "", reportsTo: "4645589", order: 1 },

    // SGOD — Planning and Research
    { id: "4252033", employeeNo: "4252033", name: "NICANOR A. LIMJUICO", position: "Senior Education Program Specialist", division: "SGOD", office: "PLANNING-RESEARCH", section: "", reportsTo: "4645589", order: 1 },
    { id: "6317759", employeeNo: "6317759", name: "JENNETH J. LAREÑA", position: "Planning Officer III", division: "SGOD", office: "PLANNING-RESEARCH", section: "", reportsTo: "4252033", order: 2 },
    { id: "6317826", employeeNo: "6317826", name: "ARMIE JOYCE P. ATERRADO", position: "Education Program Specialist II", division: "SGOD", office: "PLANNING-RESEARCH", section: "", reportsTo: "4252033", order: 3 },

    // SGOD — School Health
    { id: "6519567", employeeNo: "6519567", name: "MARY VIANNEY R. ZAPA", position: "Medical Officer III", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "4645589", order: 1 },
    { id: "6461345", employeeNo: "6461345", name: "JENINA R. AMBAYEC", position: "Dentist II", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 2 },
    { id: "6458799", employeeNo: "6458799", name: "MA SOFIA P. HONDUNA", position: "Dentist II", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 3 },
    { id: "6458800", employeeNo: "6458800", name: "JAMIE LEE V. ASEOCHE", position: "Nurse II", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 4 },
    { id: "6458807", employeeNo: "6458807", name: "RUPERT F. BARICUATRO", position: "Nurse II", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 5 },
    { id: "5017335", employeeNo: "5017335", name: "ABIGAIL HAZEL M. JAVIER", position: "Nurse II", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 6 },
    { id: "6458798", employeeNo: "6458798", name: "KAYZLE LYNNE T. MORALES", position: "Nurse II", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 7 },
    { id: "6458797", employeeNo: "6458797", name: "JECEL B. VILLANUEVA", position: "Nurse II", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 8 },
    { id: "1000050", employeeNo: "1000050", name: "ALEXIA PADERNAL", position: "Administrative Support II - COS", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 9 },
    { id: "1000051", employeeNo: "1000051", name: "MEL APRYLL RAMOS", position: "Administrative Support II - COS", division: "SGOD", office: "SCHOOL-HEALTH", section: "", reportsTo: "6519567", order: 10 }
  ]
};
