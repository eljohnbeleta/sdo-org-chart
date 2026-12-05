/*
  PHASE 1 DEMO DATA
  Replace these sample personnel records with approved, verified SDO data.
  Each person: id, name, position, division, office, section, reportsTo, order.
  `reportsTo` must match another person's id. Use null for the top-level leader.
*/
window.ORG_CHART_DATA = {
  organization: "Schools Division Office of San Pedro City",
  title: "Organizational Chart",
  divisions: [
    {
      id: "OSDS", name: "Office of the Schools Division Superintendent", shortName: "OSDS",
      offices: [
        { id: "ADMIN", name: "Administrative Services", sections: [
          { id: "PERSONNEL", name: "Personnel" },
          { id: "SUPPLY", name: "Property and Supply" },
          { id: "RECORDS", name: "Records" },
          { id: "CASH", name: "Cash" },
          { id: "GENERAL-SERVICES", name: "General Services" }
        ]},
        { id: "FINANCE", name: "Finance", sections: [
          { id: "ACCOUNTING", name: "Accounting" },
          { id: "BUDGET", name: "Budget" }
        ]},
        { id: "LEGAL", name: "Legal", sections: [] },
        { id: "ICT", name: "Information and Communications Technology", sections: [] }
      ]
    },
    {
      id: "SGOD", name: "School Governance and Operations Division", shortName: "SGOD",
      offices: [
        { id: "SMME", name: "School Management, Monitoring and Evaluation", sections: [] },
        { id: "HRD", name: "Human Resource Development", sections: [] },
        { id: "DRRM", name: "Disaster Risk Reduction and Management", sections: [] },
        { id: "EDUC-FAC", name: "Education Facilities", sections: [] },
        { id: "SCHOOL-HEALTH", name: "School Health and Nutrition", sections: [] },
        { id: "SOC-MOB", name: "Social Mobilization", sections: [] }
      ]
    },
    {
      id: "CID", name: "Curriculum Implementation Division", shortName: "CID",
      offices: [
        { id: "INSTR-MGMT", name: "Instructional Management", sections: [] },
        { id: "LEARNING-RES", name: "Learning Resource Management", sections: [] },
        { id: "ALS", name: "Alternative Learning System", sections: [] },
        { id: "CURR-SUP", name: "Curriculum Support", sections: [] }
      ]
    }
  ],
  /*
    These are intentionally labeled DEMO records, not a transcription of the
    names in the uploaded chart. Add actual records after checking the source.
  */
  personnel: [
    { id:"sds", name:"SDS NAME — REPLACE", position:"Schools Division Superintendent", division:"OSDS", office:"LEADERSHIP", section:"", reportsTo:null, order:1, initials:"SDS" },
    { id:"asds", name:"ASDS NAME — REPLACE", position:"Assistant Schools Division Superintendent", division:"OSDS", office:"LEADERSHIP", section:"", reportsTo:"sds", order:1, initials:"AS" },

    { id:"admin-head", name:"ADMINISTRATIVE OFFICER — REPLACE", position:"Administrative Officer", division:"OSDS", office:"ADMIN", section:"", reportsTo:"sds", order:1 },
    { id:"personnel-head", name:"PERSONNEL HEAD — REPLACE", position:"Personnel", division:"OSDS", office:"ADMIN", section:"PERSONNEL", reportsTo:"admin-head", order:1 },
    { id:"supply-head", name:"PROPERTY AND SUPPLY HEAD — REPLACE", position:"Property and Supply", division:"OSDS", office:"ADMIN", section:"SUPPLY", reportsTo:"admin-head", order:2 },
    { id:"records-head", name:"RECORDS HEAD — REPLACE", position:"Records", division:"OSDS", office:"ADMIN", section:"RECORDS", reportsTo:"admin-head", order:3 },
    { id:"cash-head", name:"CASH HEAD — REPLACE", position:"Cash", division:"OSDS", office:"ADMIN", section:"CASH", reportsTo:"admin-head", order:4 },
    { id:"general-head", name:"GENERAL SERVICES HEAD — REPLACE", position:"General Services", division:"OSDS", office:"ADMIN", section:"GENERAL-SERVICES", reportsTo:"admin-head", order:5 },

    { id:"finance-head", name:"FINANCE HEAD — REPLACE", position:"Finance Officer", division:"OSDS", office:"FINANCE", section:"", reportsTo:"sds", order:2 },
    { id:"accounting-head", name:"ACCOUNTING HEAD — REPLACE", position:"Accountant", division:"OSDS", office:"FINANCE", section:"ACCOUNTING", reportsTo:"finance-head", order:1 },
    { id:"budget-head", name:"BUDGET HEAD — REPLACE", position:"Budget Officer", division:"OSDS", office:"FINANCE", section:"BUDGET", reportsTo:"finance-head", order:2 },
    { id:"legal-head", name:"LEGAL OFFICER — REPLACE", position:"Legal Officer", division:"OSDS", office:"LEGAL", section:"", reportsTo:"sds", order:3 },
    { id:"ict-head", name:"ICT COORDINATOR — REPLACE", position:"ICT Coordinator", division:"OSDS", office:"ICT", section:"", reportsTo:"sds", order:4 },

    { id:"sgod-chief", name:"SGOD CHIEF — REPLACE", position:"Chief Education Supervisor", division:"SGOD", office:"SGOD-LEAD", section:"", reportsTo:"sds", order:1 },
    { id:"smm-head", name:"SMME COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"SGOD", office:"SMME", section:"", reportsTo:"sgod-chief", order:1 },
    { id:"hrd-head", name:"HRD COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"SGOD", office:"HRD", section:"", reportsTo:"sgod-chief", order:2 },
    { id:"drrm-head", name:"DRRM COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"SGOD", office:"DRRM", section:"", reportsTo:"sgod-chief", order:3 },
    { id:"fac-head", name:"EDUCATION FACILITIES COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"SGOD", office:"EDUC-FAC", section:"", reportsTo:"sgod-chief", order:4 },
    { id:"health-head", name:"SCHOOL HEALTH COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"SGOD", office:"SCHOOL-HEALTH", section:"", reportsTo:"sgod-chief", order:5 },
    { id:"soc-head", name:"SOCIAL MOBILIZATION COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"SGOD", office:"SOC-MOB", section:"", reportsTo:"sgod-chief", order:6 },

    { id:"cid-chief", name:"CID CHIEF — REPLACE", position:"Chief Education Supervisor", division:"CID", office:"CID-LEAD", section:"", reportsTo:"sds", order:2 },
    { id:"instr-head", name:"INSTRUCTIONAL MANAGEMENT COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"CID", office:"INSTR-MGMT", section:"", reportsTo:"cid-chief", order:1 },
    { id:"lr-head", name:"LEARNING RESOURCES COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"CID", office:"LEARNING-RES", section:"", reportsTo:"cid-chief", order:2 },
    { id:"als-head", name:"ALS COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"CID", office:"ALS", section:"", reportsTo:"cid-chief", order:3 },
    { id:"curr-head", name:"CURRICULUM SUPPORT COORDINATOR — REPLACE", position:"Education Program Supervisor", division:"CID", office:"CURR-SUP", section:"", reportsTo:"cid-chief", order:4 }
  ]
};
