-- ============================================================
-- SEED: University Personnel Database
-- Order: department → person → subtypes → course →
--        employment_contract, degree_qualification,
--        teaching_assignment
-- ============================================================

-- 1. DEPARTMENTS
INSERT INTO department (departmentname, departmenttype, location) VALUES
('Computer Science',        'Academic',        'Building A'),
('Mathematics',             'Academic',        'Building B'),
('Physics',                 'Academic',        'Building C'),
('Chemistry',               'Academic',        'Building D'),
('Biology',                 'Academic',        'Building A'),
('English',                 'Academic',        'Building E'),
('History',                 'Academic',        'Building B'),
('Psychology',              'Academic',        'Building F'),
('Business Administration', 'Academic',        'Building G'),
('Engineering',             'Academic',        'Building H'),
('Arts & Humanities',       'Academic',        'Building I'),
('Human Resources',         'Administrative',  'Building J'),
('Facilities Management',   'Service',         'Building K');

-- 2. PERSONS (20 lecturers, 5 admin staff, 5 service staff)
INSERT INTO person (firstname, lastname, dateofbirth, gender, phonenumber, email, address, hiredate, employmentstatus, departmentid) VALUES
-- Lecturers (personid 1–20)
('James',     'Smith',      '1975-03-12', 'Male',   '(312) 555-1001', 'james.smith@university.edu',      '101 Oak St',        '2010-03-15', 'Active',   1),
('Mary',      'Johnson',    '1978-07-22', 'Female', '(312) 555-1002', 'mary.johnson@university.edu',     '202 Maple Ave',     '2012-06-20', 'Active',   2),
('Robert',    'Williams',   '1980-11-05', 'Male',   '(312) 555-1003', 'robert.williams@university.edu',  '303 Pine Rd',       '2015-09-01', 'Active',   3),
('Patricia',  'Brown',      '1982-04-18', 'Female', '(312) 555-1004', 'patricia.brown@university.edu',   '404 Elm Blvd',      '2014-01-10', 'On Leave', 4),
('Michael',   'Jones',      '1970-09-30', 'Male',   '(312) 555-1005', 'michael.jones@university.edu',    '505 Cedar Ln',      '2008-08-20', 'Active',   5),
('Jennifer',  'Garcia',     '1973-02-14', 'Female', '(312) 555-1006', 'jennifer.garcia@university.edu',  '606 Birch Way',     '2007-05-15', 'Active',   6),
('William',   'Miller',     '1968-06-25', 'Male',   '(312) 555-1007', 'william.miller@university.edu',   '707 Walnut Dr',     '2009-11-01', 'Active',   7),
('Linda',     'Davis',      '1979-12-08', 'Female', '(312) 555-1008', 'linda.davis@university.edu',      '808 Spruce Ct',     '2013-03-20', 'Active',   8),
('David',     'Rodriguez',  '1965-05-17', 'Male',   '(312) 555-1009', 'david.rodriguez@university.edu',  '909 Hickory Pl',    '2006-07-01', 'Active',   9),
('Elizabeth', 'Martinez',   '1971-08-03', 'Female', '(312) 555-1010', 'elizabeth.martinez@university.edu','1010 Ash St',      '2011-02-14', 'Active',   10),
('Richard',   'Hernandez',  '1985-01-20', 'Male',   '(312) 555-1011', 'richard.hernandez@university.edu','1111 Poplar Ave',   '2018-08-01', 'Active',   1),
('Susan',     'Lopez',      '1983-10-11', 'Female', '(312) 555-1012', 'susan.lopez@university.edu',      '1212 Willow Rd',    '2019-01-15', 'Active',   2),
('Joseph',    'Gonzalez',   '1990-06-27', 'Male',   '(312) 555-1013', 'joseph.gonzalez@university.edu',  '1313 Chestnut Blvd','2021-09-01', 'Active',   11),
('Jessica',   'Wilson',     '1987-03-05', 'Female', '(312) 555-1014', 'jessica.wilson@university.edu',   '1414 Magnolia Ln',  '2016-04-10', 'Active',   6),
('Thomas',    'Anderson',   '1981-09-14', 'Male',   '(312) 555-1015', 'thomas.anderson@university.edu',  '1515 Sycamore Way', '2017-06-01', 'On Leave', 3),
('Sarah',     'Thomas',     '1977-12-30', 'Female', '(312) 555-1016', 'sarah.thomas@university.edu',     '1616 Dogwood Dr',   '2012-10-20', 'Active',   5),
('Charles',   'Taylor',     '1964-04-08', 'Male',   '(312) 555-1017', 'charles.taylor@university.edu',   '1717 Redwood Ct',   '2005-03-01', 'Active',   7),
('Karen',     'Moore',      '1969-07-19', 'Female', '(312) 555-1018', 'karen.moore@university.edu',      '1818 Sequoia Pl',   '2009-07-15', 'Active',   4),
('Daniel',    'Jackson',    '1976-02-23', 'Male',   '(312) 555-1019', 'daniel.jackson@university.edu',   '1919 Cypress St',   '2014-08-20', 'Active',   1),
('Nancy',     'Martin',     '1988-11-16', 'Female', '(312) 555-1020', 'nancy.martin@university.edu',     '2020 Juniper Ave',  '2020-01-06', 'Active',   8),
-- Administrative staff (personid 21–25)
('Matthew',   'Lee',        '1980-05-10', 'Male',   '(312) 555-1021', 'matthew.lee@university.edu',      '101 Admin Blvd',    '2010-06-01', 'Active',   12),
('Lisa',      'Perez',      '1983-08-22', 'Female', '(312) 555-1022', 'lisa.perez@university.edu',       '202 Admin Blvd',    '2013-03-15', 'Active',   12),
('Anthony',   'Thompson',   '1978-01-14', 'Male',   '(312) 555-1023', 'anthony.thompson@university.edu', '303 Admin Blvd',    '2011-09-01', 'Active',   12),
('Betty',     'White',      '1975-11-30', 'Female', '(312) 555-1024', 'betty.white@university.edu',      '404 Admin Blvd',    '2015-02-20', 'Active',   12),
('Mark',      'Harris',     '1985-07-07', 'Male',   '(312) 555-1025', 'mark.harris@university.edu',      '505 Admin Blvd',    '2018-07-01', 'On Leave', 12),
-- Service staff (personid 26–30)
('Margaret',  'Sanchez',    '1990-03-25', 'Female', '(312) 555-1026', 'margaret.sanchez@university.edu', '101 Service Rd',    '2019-08-01', 'Active',   13),
('Donald',    'Clark',      '1982-09-12', 'Male',   '(312) 555-1027', 'donald.clark@university.edu',     '202 Service Rd',    '2016-05-10', 'Active',   13),
('Sandra',    'Ramirez',    '1986-06-18', 'Female', '(312) 555-1028', 'sandra.ramirez@university.edu',   '303 Service Rd',    '2017-11-01', 'Active',   13),
('Steven',    'Lewis',      '1979-12-03', 'Male',   '(312) 555-1029', 'steven.lewis@university.edu',     '404 Service Rd',    '2014-04-15', 'Active',   13),
('Ashley',    'Robinson',   '1993-04-27', 'Female', '(312) 555-1030', 'ashley.robinson@university.edu',  '505 Service Rd',    '2021-02-01', 'Active',   13);

-- Update department managers (point to real person IDs)
UPDATE department SET managerid = 1  WHERE departmentname = 'Computer Science';
UPDATE department SET managerid = 2  WHERE departmentname = 'Mathematics';
UPDATE department SET managerid = 3  WHERE departmentname = 'Physics';
UPDATE department SET managerid = 18 WHERE departmentname = 'Chemistry';
UPDATE department SET managerid = 5  WHERE departmentname = 'Biology';
UPDATE department SET managerid = 6  WHERE departmentname = 'English';
UPDATE department SET managerid = 17 WHERE departmentname = 'History';
UPDATE department SET managerid = 8  WHERE departmentname = 'Psychology';
UPDATE department SET managerid = 9  WHERE departmentname = 'Business Administration';
UPDATE department SET managerid = 10 WHERE departmentname = 'Engineering';
UPDATE department SET managerid = 13 WHERE departmentname = 'Arts & Humanities';
UPDATE department SET managerid = 21 WHERE departmentname = 'Human Resources';
UPDATE department SET managerid = 27 WHERE departmentname = 'Facilities Management';

-- 3. LECTURERS (references person 1–20)
INSERT INTO lecturer (lecturerid, facultyrank, tenurestatus, researcharea) VALUES
(1,  'Full Professor',        'Tenured',        'Artificial Intelligence'),
(2,  'Associate Professor',   'Tenured',        'Number Theory'),
(3,  'Assistant Professor',   'Tenure-Track',   'Quantum Mechanics'),
(4,  'Lecturer',              'Non-Tenure',     'Organic Chemistry'),
(5,  'Full Professor',        'Tenured',        'Molecular Biology'),
(6,  'Department Chair',      'Tenured',        'Linguistics'),
(7,  'Full Professor',        'Tenured',        'Medieval History'),
(8,  'Associate Professor',   'Tenured',        'Cognitive Psychology'),
(9,  'Dean',                  'Tenured',        'Strategic Management'),
(10, 'Full Professor',        'Tenured',        'Structural Engineering'),
(11, 'Assistant Professor',   'Tenure-Track',   'Machine Learning'),
(12, 'Lecturer',              'Non-Tenure',     'Statistics'),
(13, 'Teaching Assistant',    'Non-Tenure',     'Contemporary Art'),
(14, 'Associate Professor',   'Tenured',        'Creative Writing'),
(15, 'Research Fellow',       'Non-Tenure',     'Astrophysics'),
(16, 'Associate Professor',   'Tenured',        'Ecology'),
(17, 'Department Chair',      'Tenured',        'World History'),
(18, 'Full Professor',        'Tenured',        'Biochemistry'),
(19, 'Associate Professor',   'Tenured',        'Computer Networks'),
(20, 'Lecturer',              'Non-Tenure',     'Behavioral Psychology');

-- 4. ADMINISTRATIVE STAFF (references person 21–25)
INSERT INTO administrative_staff (adminid, adminrole, officelocation, isexecutive) VALUES
(21, 'HR Director',           'Building J, Room 501', true),
(22, 'HR Coordinator',        'Building J, Room 502', false),
(23, 'Recruitment Manager',   'Building J, Room 503', false),
(24, 'Payroll Specialist',    'Building J, Room 504', false),
(25, 'HR Administrator',      'Building J, Room 505', false);

-- 5. SERVICE STAFF (references person 26–30)
INSERT INTO service_staff (staffid, stafftype, assignedshift, certification) VALUES
(26, 'Custodial',   'Morning',   'OSHA Safety Certified'),
(27, 'Maintenance', 'Afternoon', 'Electrical License'),
(28, 'Security',    'Night',     'Security Guard License'),
(29, 'Groundskeeping', 'Morning','Horticulture Certificate'),
(30, 'Custodial',   'Afternoon', 'OSHA Safety Certified');

-- 6. COURSES
INSERT INTO course (coursecode, coursename, credits, departmentid) VALUES
('CS101',  'Introduction to Programming',      3, 1),
('CS201',  'Data Structures & Algorithms',     3, 1),
('CS301',  'Database Systems',                 3, 1),
('CS401',  'Machine Learning',                 3, 1),
('MATH101','Calculus I',                       4, 2),
('MATH201','Linear Algebra',                   3, 2),
('MATH301','Statistics & Probability',         3, 2),
('PHYS101','General Physics I',                4, 3),
('PHYS201','Quantum Physics',                  3, 3),
('CHEM101','General Chemistry',                4, 4),
('CHEM201','Organic Chemistry',                3, 4),
('BIO101', 'Cell Biology',                     4, 5),
('BIO201', 'Genetics',                         3, 5),
('ENG101', 'Academic Writing',                 3, 6),
('ENG201', 'Literature Survey',                3, 6),
('HIST101','World History',                    3, 7),
('HIST201','Modern History',                   3, 7),
('PSY101', 'Introduction to Psychology',       3, 8),
('PSY201', 'Cognitive Psychology',             3, 8),
('BUS101', 'Business Fundamentals',            3, 9),
('BUS201', 'Organizational Behavior',          3, 9),
('ENG301', 'Structural Engineering Basics',    3, 10),
('ART101', 'Introduction to Arts',             3, 11),
('ART201', 'Contemporary Art & Culture',       3, 11);

-- 7. EMPLOYMENT CONTRACTS
INSERT INTO employment_contract (personid, contracttype, startdate, enddate, basesalary) VALUES
(1,  'Full-time',  '2010-03-15', NULL,         95000.00),
(2,  'Full-time',  '2012-06-20', NULL,         82000.00),
(3,  'Full-time',  '2015-09-01', NULL,         75000.00),
(4,  'Full-time',  '2014-01-10', NULL,         65000.00),
(5,  'Full-time',  '2008-08-20', NULL,        105000.00),
(6,  'Full-time',  '2007-05-15', NULL,        115000.00),
(7,  'Full-time',  '2009-11-01', NULL,         98000.00),
(8,  'Full-time',  '2013-03-20', NULL,         80000.00),
(9,  'Full-time',  '2006-07-01', NULL,        140000.00),
(10, 'Full-time',  '2011-02-14', NULL,        112000.00),
(11, 'Full-time',  '2018-08-01', NULL,         78000.00),
(12, 'Part-time',  '2019-01-15', '2025-12-31', 42000.00),
(13, 'Part-time',  '2021-09-01', '2025-12-31', 35000.00),
(14, 'Full-time',  '2016-04-10', NULL,         80000.00),
(15, 'Freelance',  '2017-06-01', '2026-05-31', 72000.00),
(16, 'Full-time',  '2012-10-20', NULL,         84000.00),
(17, 'Full-time',  '2005-03-01', NULL,        108000.00),
(18, 'Full-time',  '2009-07-15', NULL,         97000.00),
(19, 'Full-time',  '2014-08-20', NULL,         88000.00),
(20, 'Full-time',  '2020-01-06', NULL,         63000.00),
(21, 'Full-time',  '2010-06-01', NULL,         90000.00),
(22, 'Full-time',  '2013-03-15', NULL,         68000.00),
(23, 'Full-time',  '2011-09-01', NULL,         72000.00),
(24, 'Full-time',  '2015-02-20', NULL,         65000.00),
(25, 'Full-time',  '2018-07-01', NULL,         60000.00),
(26, 'Full-time',  '2019-08-01', NULL,         48000.00),
(27, 'Full-time',  '2016-05-10', NULL,         52000.00),
(28, 'Full-time',  '2017-11-01', NULL,         50000.00),
(29, 'Full-time',  '2014-04-15', NULL,         47000.00),
(30, 'Full-time',  '2021-02-01', NULL,         45000.00);

-- 8. DEGREE QUALIFICATIONS
INSERT INTO degree_qualification (personid, degreetitle, institutionname, yearobtained) VALUES
(1,  'Ph.D. Computer Science',     'MIT',                          2003),
(1,  'M.Sc. Computer Science',     'Stanford University',          1999),
(2,  'Ph.D. Mathematics',          'Harvard University',           2005),
(3,  'Ph.D. Physics',              'Caltech',                      2010),
(4,  'Ph.D. Chemistry',            'University of Chicago',        2008),
(5,  'Ph.D. Biology',              'Johns Hopkins University',     2001),
(6,  'Ph.D. English Literature',   'Yale University',              2000),
(7,  'Ph.D. History',              'Princeton University',         1998),
(8,  'Ph.D. Psychology',           'Columbia University',          2006),
(9,  'Ph.D. Business Admin',       'Wharton School',              1997),
(10, 'Ph.D. Civil Engineering',    'UC Berkeley',                  2004),
(11, 'Ph.D. Computer Science',     'Carnegie Mellon University',   2015),
(12, 'M.Sc. Mathematics',          'University of Michigan',       2016),
(13, 'B.A. Fine Arts',             'Rhode Island School of Design',2019),
(14, 'Ph.D. English',              'University of Virginia',       2012),
(15, 'Ph.D. Astrophysics',         'Caltech',                      2014),
(16, 'Ph.D. Ecology',              'Cornell University',           2007),
(17, 'Ph.D. Modern History',       'Oxford University',            1996),
(18, 'Ph.D. Biochemistry',         'Stanford University',          2002),
(19, 'Ph.D. Computer Networks',    'Georgia Tech',                 2009),
(20, 'M.Sc. Psychology',           'University of Florida',        2017);

-- 9. TEACHING ASSIGNMENTS
INSERT INTO teaching_assignment (lecturerid, courseid, teachingrole, semester, academicyear) VALUES
(1,  1,  'Lead Lecturer',      'Fall',   2025),
(1,  2,  'Lead Lecturer',      'Spring', 2025),
(11, 4,  'Lead Lecturer',      'Fall',   2025),
(11, 2,  'Teaching Assistant', 'Spring', 2025),
(2,  5,  'Lead Lecturer',      'Fall',   2025),
(2,  6,  'Lead Lecturer',      'Spring', 2025),
(12, 7,  'Lead Lecturer',      'Fall',   2025),
(12, 5,  'Teaching Assistant', 'Spring', 2025),
(3,  8,  'Lead Lecturer',      'Fall',   2025),
(15, 9,  'Lead Lecturer',      'Spring', 2025),
(4,  10, 'Lead Lecturer',      'Fall',   2025),
(18, 11, 'Lead Lecturer',      'Spring', 2025),
(5,  12, 'Lead Lecturer',      'Fall',   2025),
(16, 13, 'Lead Lecturer',      'Spring', 2025),
(6,  14, 'Lead Lecturer',      'Fall',   2025),
(14, 15, 'Lead Lecturer',      'Spring', 2025),
(13, 15, 'Teaching Assistant', 'Fall',   2025),
(7,  16, 'Lead Lecturer',      'Fall',   2025),
(17, 17, 'Lead Lecturer',      'Spring', 2025),
(8,  18, 'Lead Lecturer',      'Fall',   2025),
(20, 19, 'Lead Lecturer',      'Spring', 2025),
(20, 18, 'Teaching Assistant', 'Fall',   2025),
(9,  20, 'Lead Lecturer',      'Fall',   2025),
(10, 22, 'Lead Lecturer',      'Fall',   2025),
(13, 23, 'Lead Lecturer',      'Spring', 2025),
(13, 24, 'Lead Lecturer',      'Fall',   2025),
(19, 3,  'Lead Lecturer',      'Spring', 2025),
(19, 1,  'Teaching Assistant', 'Fall',   2025);
