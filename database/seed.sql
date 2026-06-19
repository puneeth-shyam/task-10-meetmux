-- Insert Categories
INSERT INTO categories (id, name) VALUES 
(1, 'Technology'),
(2, 'Finance'),
(3, 'Healthcare'),
(4, 'Education'),
(5, 'Marketing')
ON CONFLICT (id) DO NOTHING;

-- Reset sequence for categories
SELECT setval('categories_id_seq', (SELECT MAX(id) FROM categories));

-- Insert Dummy Users
INSERT INTO users (name, email) VALUES
('Admin User', 'admin@example.com'),
('John Doe', 'john@example.com')
ON CONFLICT (email) DO NOTHING;

-- Insert 30 Records
INSERT INTO records (name, status, category_id, description) VALUES
('Cloud Migration Project', 'Active', 1, 'Migrating on-prem servers to AWS.'),
('Q3 Financial Audit', 'Completed', 2, 'Quarterly audit for compliance.'),
('Patient Portal Update', 'Pending', 3, 'Adding new features to patient portal.'),
('New Curriculum Design', 'Active', 4, 'Designing the fall semester syllabus.'),
('Social Media Campaign', 'Completed', 5, 'Launch of the new product campaign.'),
('Server Maintenance', 'Pending', 1, 'Routine maintenance for database servers.'),
('Budget Forecasting 2027', 'Active', 2, 'Preparing financial forecasts.'),
('Vaccine Distribution App', 'Completed', 3, 'App to track vaccine shipments.'),
('Online Testing Platform', 'Active', 4, 'Developing secure testing environment.'),
('SEO Optimization', 'Pending', 5, 'Improving website search ranking.'),
('Network Security Audit', 'Completed', 1, 'Annual security assessment.'),
('Tax Filing Automation', 'Active', 2, 'Automating employee tax filings.'),
('Telehealth Integration', 'Pending', 3, 'Integrating video calls into the app.'),
('Student Orientation Portal', 'Completed', 4, 'Portal for new student onboarding.'),
('Email Marketing Strategy', 'Active', 5, 'Drafting newsletter content.'),
('Data Center Expansion', 'Pending', 1, 'Adding new racks and cooling systems.'),
('Payroll System Upgrade', 'Completed', 2, 'Upgrading to the latest payroll software.'),
('Medical Records Digitization', 'Active', 3, 'Scanning and indexing old files.'),
('E-learning Modules', 'Pending', 4, 'Creating interactive course content.'),
('Brand Refresh', 'Completed', 5, 'Updating company logo and colors.'),
('API Gateway Setup', 'Active', 1, 'Configuring new API gateway.'),
('Investment Portfolio Review', 'Pending', 2, 'Reviewing client portfolios.'),
('Clinical Trial Tracker', 'Completed', 3, 'Software for managing trial data.'),
('Alumni Network App', 'Active', 4, 'App to connect former students.'),
('Content Marketing Plan', 'Pending', 5, 'Planning blog posts for next quarter.'),
('Disaster Recovery Testing', 'Completed', 1, 'Simulating server outages.'),
('Expense Report Analysis', 'Active', 2, 'Analyzing Q2 expenses.'),
('Hospital Management System', 'Pending', 3, 'Upgrading core HMS.'),
('Teacher Training Program', 'Completed', 4, 'Workshops for staff.'),
('Ad Campaign Analytics', 'Active', 5, 'Reviewing conversion rates.');
