-- Phase 2: Public Read-Only RLS Policies + Initial SDO San Pedro City Seed Data
-- Run this in your Supabase Dashboard -> SQL Editor.

-- 1. Add employee_no column to personnel if not already present
alter table public.personnel
  add column if not exists employee_no text;

-- 2. Public read-only RLS policies (only published records are visible to public/anon)
drop policy if exists "Public read published divisions" on public.divisions;
create policy "Public read published divisions"
  on public.divisions for select
  using (is_published = true);

drop policy if exists "Public read published offices" on public.offices;
create policy "Public read published offices"
  on public.offices for select
  using (is_published = true);

drop policy if exists "Public read published sections" on public.sections;
create policy "Public read published sections"
  on public.sections for select
  using (is_published = true);

drop policy if exists "Public read published personnel" on public.personnel;
create policy "Public read published personnel"
  on public.personnel for select
  using (is_published = true);

-- 3. Seed Divisions
insert into public.divisions (id, name, short_name, display_order, is_published) values
  ('OSDS', 'Office of the Schools Division Superintendent', 'OSDS', 1, true),
  ('SGOD', 'School Governance and Operations Division', 'SGOD', 2, true),
  ('CID', 'Curriculum Implementation Division', 'CID', 3, true)
on conflict (id) do update set
  name = excluded.name,
  short_name = excluded.short_name,
  display_order = excluded.display_order;

-- 4. Seed Offices
insert into public.offices (id, division_id, name, display_order, is_published) values
  ('LEADERSHIP', 'OSDS', 'Office of the SDS / ASDS', 0, true),
  ('ADMIN', 'OSDS', 'Administrative Services', 1, true),
  ('FINANCE', 'OSDS', 'Finance', 2, true),
  ('LEGAL', 'OSDS', 'Legal Unit', 3, true),
  ('ICT', 'OSDS', 'Information and Communication Technology Unit', 4, true),

  ('SGOD-LEAD', 'SGOD', 'SGOD Chief Office', 1, true),
  ('SMME', 'SGOD', 'School Management Monitoring and Evaluation Section', 2, true),
  ('HRD', 'SGOD', 'HRD - Human Resource Development', 3, true),
  ('DRRM', 'SGOD', 'DRRM Section', 4, true),
  ('EDUC-FAC', 'SGOD', 'Education Facilities', 5, true),
  ('SCHOOL-HEALTH', 'SGOD', 'School Health', 6, true),
  ('SOC-MOB', 'SGOD', 'Social Mobilization and Networking', 7, true),
  ('PLANNING-RESEARCH', 'SGOD', 'Planning and Research', 8, true),

  ('EPS', 'CID', 'Education Program Supervisor', 1, true),
  ('PSDS', 'CID', 'Public Schools District Supervisor', 2, true),
  ('ALS', 'CID', 'Alternative Learning System', 3, true),
  ('LEARNING-RES', 'CID', 'Learning Resource Management Section', 4, true)
on conflict (id) do update set
  division_id = excluded.division_id,
  name = excluded.name,
  display_order = excluded.display_order;

-- 5. Seed Sections
insert into public.sections (id, office_id, name, display_order, is_published) values
  ('PERSONNEL', 'ADMIN', 'Personnel Section', 1, true),
  ('SUPPLY', 'ADMIN', 'Property and Supply Section', 2, true),
  ('RECORDS', 'ADMIN', 'Record Section', 3, true),
  ('CASH', 'ADMIN', 'Cash Section', 4, true),
  ('PROCUREMENT', 'ADMIN', 'Procurement Section', 5, true),
  ('GENERAL-SERVICES', 'ADMIN', 'General Services', 6, true),
  ('ACCOUNTING', 'FINANCE', 'Accounting Section', 1, true),
  ('BUDGET', 'FINANCE', 'Budget Section', 2, true)
on conflict (id) do update set
  office_id = excluded.office_id,
  name = excluded.name,
  display_order = excluded.display_order;

-- 6. Seed Personnel (83 records)
insert into public.personnel (id, employee_no, full_name, position, division_id, office_id, section_id, reports_to, display_order, is_published) values
  -- OSDS Leadership
  ('00000000-0000-0000-0000-000000000001', '4253475', 'PHILLIP B. GALLENDEZ', 'OIC - Schools Division Superintendent', 'OSDS', 'LEADERSHIP', null, null, 1, true),
  ('00000000-0000-0000-0000-000000000002', '6466229', 'FERNAN JOSEPH D. ALFONSO', 'Administrative Assistant III', 'OSDS', 'LEADERSHIP', null, '00000000-0000-0000-0000-000000000001', 2, true),
  ('00000000-0000-0000-0000-000000000003', '6519581', 'PAMELA M. OLIVENZA', 'Administrative Assistant I', 'OSDS', 'LEADERSHIP', null, '00000000-0000-0000-0000-000000000001', 3, true),
  ('00000000-0000-0000-0000-000000000004', '1000035', 'CARLO P. MAGO', 'Driver - MOOE', 'OSDS', 'LEADERSHIP', null, '00000000-0000-0000-0000-000000000001', 4, true),
  ('00000000-0000-0000-0000-000000000005', '6519576', 'CHRISTOPHER JOHN C. TABRILLA', 'Administrative Aide VI', 'OSDS', 'LEADERSHIP', null, '00000000-0000-0000-0000-000000000001', 5, true),
  ('00000000-0000-0000-0000-000000000006', '6459306', 'MARVIN O. DEFANTE', 'Administrative Aide IV', 'OSDS', 'LEADERSHIP', null, '00000000-0000-0000-0000-000000000001', 6, true),

  -- Legal & ICT
  ('00000000-0000-0000-0000-000000000007', '6458826', 'SHEILA MAE D. LAUDE', 'Attorney III', 'OSDS', 'LEGAL', null, '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000008', '6458806', 'GIZELLE E. CABREJAS', 'Legal Assistant I', 'OSDS', 'LEGAL', null, '00000000-0000-0000-0000-000000000007', 2, true),
  ('00000000-0000-0000-0000-000000000009', '6459308', 'LYKA JANE A. LEOSALA', 'Information Technology Officer I', 'OSDS', 'ICT', null, '00000000-0000-0000-0000-000000000001', 1, true),

  -- General Services
  ('00000000-0000-0000-0000-000000000010', '6404524', 'PAUL JEREMY I. AGUJA', 'Administrative Officer V', 'OSDS', 'ADMIN', 'GENERAL-SERVICES', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000011', '6459301', 'LOIDA GRACE B. ALARCON', 'Administrative Assistant II', 'OSDS', 'ADMIN', 'GENERAL-SERVICES', '00000000-0000-0000-0000-000000000010', 2, true),
  ('00000000-0000-0000-0000-000000000012', '6472858', 'ADRIAN GERALD JAMES O. VICENCIO', 'Administrative Aide VI', 'OSDS', 'ADMIN', 'GENERAL-SERVICES', '00000000-0000-0000-0000-000000000010', 3, true),
  ('00000000-0000-0000-0000-000000000013', '6464868', 'JAYPEE Q. JASA', 'Administrative Aide I', 'OSDS', 'ADMIN', 'GENERAL-SERVICES', '00000000-0000-0000-0000-000000000010', 4, true),
  ('00000000-0000-0000-0000-000000000014', '6472855', 'MARLON P. METRAN', 'Administrative Aide I', 'OSDS', 'ADMIN', 'GENERAL-SERVICES', '00000000-0000-0000-0000-000000000010', 5, true),

  -- Personnel Section
  ('00000000-0000-0000-0000-000000000015', '4569779', 'LORINA B. JURADA', 'Administrative Officer IV', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000016', '6404953', 'NERIE VIEN C. ECHON', 'Administrative Officer II', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000015', 2, true),
  ('00000000-0000-0000-0000-000000000017', '6458809', 'MARY KRIS ANNE B. CAJANO', 'Administrative Assistant III', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000015', 3, true),
  ('00000000-0000-0000-0000-000000000018', '6458804', 'MICHAEL ANGELO S. MORESCA', 'Administrative Assistant III', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000015', 4, true),
  ('00000000-0000-0000-0000-000000000019', '6467340', 'MA THERESA D. MARQUEZ', 'Administrative Assistant III', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000015', 5, true),
  ('00000000-0000-0000-0000-000000000020', '6397830', 'MICHELLE G. RENDORA', 'Administrative Assistant III', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000015', 6, true),
  ('00000000-0000-0000-0000-000000000021', '6519579', 'ABIGAIL A. OLIVENZA', 'Administrative Assistant III', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000015', 7, true),
  ('00000000-0000-0000-0000-000000000022', '6519582', 'EMELLOU S. ORIBIA', 'Administrative Aide VI', 'OSDS', 'ADMIN', 'PERSONNEL', '00000000-0000-0000-0000-000000000015', 8, true),

  -- Property and Supply
  ('00000000-0000-0000-0000-000000000023', '5485802', 'CHRISTOPER E. COMIA', 'Administrative Officer IV', 'OSDS', 'ADMIN', 'SUPPLY', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000024', '6459299', 'DANIEL M. DAITOL', 'Administrative Assistant III', 'OSDS', 'ADMIN', 'SUPPLY', '00000000-0000-0000-0000-000000000023', 2, true),
  ('00000000-0000-0000-0000-000000000025', '6523050', 'ELJOHN S. BELETA', 'Administrative Aide VI', 'OSDS', 'ADMIN', 'SUPPLY', '00000000-0000-0000-0000-000000000023', 3, true),

  -- Records
  ('00000000-0000-0000-0000-000000000026', '5909780', 'ANNRA T. ELEN', 'Administrative Officer IV', 'OSDS', 'ADMIN', 'RECORDS', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000027', '6465358', 'EDWIN JOSEPH B. DE PERALTA', 'Administrative Aide VI', 'OSDS', 'ADMIN', 'RECORDS', '00000000-0000-0000-0000-000000000026', 2, true),

  -- Cash
  ('00000000-0000-0000-0000-000000000028', '4360172', 'MA CRISTINA N. PACIA', 'Administrative Officer IV', 'OSDS', 'ADMIN', 'CASH', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000029', '6459305', 'KRISTINE KATE R. AGUILAR', 'Administrative Aide VI', 'OSDS', 'ADMIN', 'CASH', '00000000-0000-0000-0000-000000000028', 2, true),

  -- Procurement
  ('00000000-0000-0000-0000-000000000030', '6404956', 'SARAH LYNNE G. DELA CRUZ', 'Administrative Officer IV', 'OSDS', 'ADMIN', 'PROCUREMENT', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000031', '6466198', 'ARCEL F. SOPEÑA', 'Administrative Officer II', 'OSDS', 'ADMIN', 'PROCUREMENT', '00000000-0000-0000-0000-000000000030', 2, true),

  -- Accounting
  ('00000000-0000-0000-0000-000000000032', '6523051', 'ANDREA L. MATUNDAN', 'Accountant III', 'OSDS', 'FINANCE', 'ACCOUNTING', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000033', '6459605', 'JESSA M. FIEDALAN', 'Administrative Assistant III', 'OSDS', 'FINANCE', 'ACCOUNTING', '00000000-0000-0000-0000-000000000032', 2, true),
  ('00000000-0000-0000-0000-000000000034', '6471110', 'CRISTAL O. JOSUE', 'Administrative Assistant III', 'OSDS', 'FINANCE', 'ACCOUNTING', '00000000-0000-0000-0000-000000000032', 3, true),
  ('00000000-0000-0000-0000-000000000035', '6475363', 'CHARLYN JOY N. VALDERRAMA', 'Administrative Assistant II', 'OSDS', 'FINANCE', 'ACCOUNTING', '00000000-0000-0000-0000-000000000032', 4, true),
  ('00000000-0000-0000-0000-000000000036', '6471111', 'ARLENE R. ANGELES', 'Administrative Aide VI', 'OSDS', 'FINANCE', 'ACCOUNTING', '00000000-0000-0000-0000-000000000032', 5, true),

  -- Budget
  ('00000000-0000-0000-0000-000000000037', '0005794', 'CAROLINA B. ALCANTARA', 'Administrative Officer V', 'OSDS', 'FINANCE', 'BUDGET', '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000038', '6468178', 'BABY HAZEL ANN D. PERFAS', 'Administrative Assistant III', 'OSDS', 'FINANCE', 'BUDGET', '00000000-0000-0000-0000-000000000037', 2, true),
  ('00000000-0000-0000-0000-000000000039', '6519578', 'ASHNIE HAYA A. PAPANDAYAN', 'Administrative Aide VI', 'OSDS', 'FINANCE', 'BUDGET', '00000000-0000-0000-0000-000000000037', 3, true),

  -- CID EPS
  ('00000000-0000-0000-0000-000000000040', '4167298', 'CRISPENIANA P. BAUYON', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000041', '0006248', 'ERNESTO C. CABERTE JR.', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 2, true),
  ('00000000-0000-0000-0000-000000000042', '4267890', 'REGINAL G. GRAFIL', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 3, true),
  ('00000000-0000-0000-0000-000000000043', '4265330', 'MARIA BELYNDA L. LALLABBAN', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 4, true),
  ('00000000-0000-0000-0000-000000000044', '4177257', 'MARITES R. RAMIREZ', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 5, true),
  ('00000000-0000-0000-0000-000000000045', '4364184', 'ASHER H. PASCO', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 6, true),
  ('00000000-0000-0000-0000-000000000046', '4239981', 'NIDA C. SANTOS', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 7, true),
  ('00000000-0000-0000-0000-000000000047', '4645662', 'CHARINA C. SUYAO', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 8, true),
  ('00000000-0000-0000-0000-000000000048', '5499944', 'RICKY P. TORRENUEVA', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 9, true),
  ('00000000-0000-0000-0000-000000000049', '4246363', 'LAILYN C. VINZON', 'Education Program Supervisor', 'CID', 'EPS', null, '00000000-0000-0000-0000-000000000001', 10, true),

  -- CID PSDS
  ('00000000-0000-0000-0000-000000000050', '4401488', 'EMELINDA O. AMIL', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000051', '6382031', 'SHIRLEY J. BRITOS', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 2, true),
  ('00000000-0000-0000-0000-000000000052', '4253275', 'EMMA E. CARRILLO', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 3, true),
  ('00000000-0000-0000-0000-000000000053', '4459552', 'RAINIEL VICTOR M. CRISOLOGO', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 4, true),
  ('00000000-0000-0000-0000-000000000054', '4423948', 'ROSALIE M. MABALE', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 5, true),
  ('00000000-0000-0000-0000-000000000055', '4428856', 'VENANCIO T. MIRASOL JR.', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 6, true),
  ('00000000-0000-0000-0000-000000000056', '4560318', 'MERLINA J. PLACINO', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 7, true),
  ('00000000-0000-0000-0000-000000000057', '4177257', 'REGINA N. RAMIREZ', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 8, true),
  ('00000000-0000-0000-0000-000000000058', '4360263', 'JOHN DANIEL P. TEC', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 9, true),
  ('00000000-0000-0000-0000-000000000059', '4184290', 'LUCIA F. TOLENTINO', 'Public Schools District Supervisor', 'CID', 'PSDS', null, '00000000-0000-0000-0000-000000000001', 10, true),

  -- CID ALS & LRMS
  ('00000000-0000-0000-0000-000000000060', '4648268', 'APRIL CLAIRE P. MANLANGIT', 'Education Program Specialist II', 'CID', 'ALS', null, '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000061', '4650404', 'ROWENA JUNE B. MIRONDO', 'Education Program Specialist II', 'CID', 'ALS', null, '00000000-0000-0000-0000-000000000001', 2, true),
  ('00000000-0000-0000-0000-000000000062', '6519580', 'URAYJAN M. BORLAZA', 'Project Development Officer II', 'CID', 'LEARNING-RES', null, '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000063', '6459296', 'CARL ANTHONY B. ALORA', 'Librarian II', 'CID', 'LEARNING-RES', null, '00000000-0000-0000-0000-000000000001', 2, true),

  -- SGOD Chief Office
  ('00000000-0000-0000-0000-000000000064', '4645589', 'FREDERICK G. BYRD JR', 'Chief Education Supervisor', 'SGOD', 'SGOD-LEAD', null, '00000000-0000-0000-0000-000000000001', 1, true),
  ('00000000-0000-0000-0000-000000000065', '4130587', 'VIVIAN L. PETRASANTA', 'Education Program Supervisor', 'SGOD', 'SGOD-LEAD', null, '00000000-0000-0000-0000-000000000064', 2, true),

  -- SGOD Units
  ('00000000-0000-0000-0000-000000000066', '4460121', 'LAURENCE E. PARTO', 'Senior Education Program Specialist', 'SGOD', 'SMME', null, '00000000-0000-0000-0000-000000000064', 1, true),
  ('00000000-0000-0000-0000-000000000067', '6317489', 'ORIMAR M. GUAB-DAGANDAN', 'Senior Education Program Specialist', 'SGOD', 'HRD', null, '00000000-0000-0000-0000-000000000064', 1, true),
  ('00000000-0000-0000-0000-000000000068', '6313312', 'JEROME Q. JASA', 'Project Development Officer II', 'SGOD', 'DRRM', null, '00000000-0000-0000-0000-000000000064', 1, true),
  ('00000000-0000-0000-0000-000000000069', '6460131', 'SHERWIN P. SANTOS', 'Engineer III', 'SGOD', 'EDUC-FAC', null, '00000000-0000-0000-0000-000000000064', 1, true),
  ('00000000-0000-0000-0000-000000000070', '4569589', 'MARYROSE S. AGUILAR', 'Senior Education Program Specialist', 'SGOD', 'SOC-MOB', null, '00000000-0000-0000-0000-000000000064', 1, true),

  -- SGOD Planning and Research
  ('00000000-0000-0000-0000-000000000071', '4252033', 'NICANOR A. LIMJUICO', 'Senior Education Program Specialist', 'SGOD', 'PLANNING-RESEARCH', null, '00000000-0000-0000-0000-000000000064', 1, true),
  ('00000000-0000-0000-0000-000000000072', '6317759', 'JENNETH J. LAREÑA', 'Planning Officer III', 'SGOD', 'PLANNING-RESEARCH', null, '00000000-0000-0000-0000-000000000071', 2, true),
  ('00000000-0000-0000-0000-000000000073', '6317826', 'ARMIE JOYCE P. ATERRADO', 'Education Program Specialist II', 'SGOD', 'PLANNING-RESEARCH', null, '00000000-0000-0000-0000-000000000071', 3, true),

  -- SGOD School Health
  ('00000000-0000-0000-0000-000000000074', '6519567', 'MARY VIANNEY R. ZAPA', 'Medical Officer III', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000064', 1, true),
  ('00000000-0000-0000-0000-000000000075', '6461345', 'JENINA R. AMBAYEC', 'Dentist II', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 2, true),
  ('00000000-0000-0000-0000-000000000076', '6458799', 'MA SOFIA P. HONDUNA', 'Dentist II', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 3, true),
  ('00000000-0000-0000-0000-000000000077', '6458800', 'JAMIE LEE V. ASEOCHE', 'Nurse II', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 4, true),
  ('00000000-0000-0000-0000-000000000078', '6458807', 'RUPERT F. BARICUATRO', 'Nurse II', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 5, true),
  ('00000000-0000-0000-0000-000000000079', '5017335', 'ABIGAIL HAZEL M. JAVIER', 'Nurse II', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 6, true),
  ('00000000-0000-0000-0000-000000000080', '6458798', 'KAYZLE LYNNE T. MORALES', 'Nurse II', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 7, true),
  ('00000000-0000-0000-0000-000000000081', '6458797', 'JECEL B. VILLANUEVA', 'Nurse II', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 8, true),
  ('00000000-0000-0000-0000-000000000082', '1000050', 'ALEXIA PADERNAL', 'Administrative Support II - COS', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 9, true),
  ('00000000-0000-0000-0000-000000000083', '1000051', 'MEL APRYLL RAMOS', 'Administrative Support II - COS', 'SGOD', 'SCHOOL-HEALTH', null, '00000000-0000-0000-0000-000000000074', 10, true)
on conflict (id) do nothing;
