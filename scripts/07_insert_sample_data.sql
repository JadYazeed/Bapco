-- QHSE Database Schema - Part 7: Sample Data

-- Insert sample users
INSERT INTO users (email, full_name, department, role, region, country, site) VALUES
  ('admin@osos.com', 'Admin User', 'HSE', 'admin', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('manager@osos.com', 'HSE Manager', 'HSE', 'manager', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('supervisor@osos.com', 'Operations Supervisor', 'Operations', 'supervisor', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('operator1@osos.com', 'John Smith', 'Operations', 'operator', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('operator2@osos.com', 'Sarah Johnson', 'Maintenance', 'operator', 'Asia Pacific', 'Singapore', 'Jurong Island');

-- Insert sample BBSM observations
INSERT INTO bbsm_observations (observer_id, location, department_id, category, type, severity, description, status, region, country, site)
SELECT 
  u.id,
  'Unit 100 - Control Room',
  d.id,
  'PPE Usage',
  'At-Risk',
  'Medium',
  'Operator not wearing safety glasses in control room',
  'Open',
  'Middle East',
  'Saudi Arabia',
  'Riyadh Plant'
FROM users u, departments d
WHERE u.email = 'operator1@osos.com' AND d.name = 'Operations'
LIMIT 1;

-- Insert sample CERP scenario
INSERT INTO cerp_scenarios (name, type, severity, description, response_procedures, status, created_by)
SELECT 
  'Chemical Spill Response',
  'Chemical Spill',
  'High',
  'Response procedures for hazardous chemical spills in process areas',
  'Evacuate area, activate emergency response team, contain spill, notify authorities',
  'Active',
  u.id
FROM users u
WHERE u.email = 'manager@osos.com'
LIMIT 1;

-- Insert sample PSSR review
INSERT INTO pssr_reviews (review_number, project_name, equipment_name, unit, review_type, start_date, target_completion, status, created_by)
SELECT 
  'PSSR-2024-001',
  'Compressor Upgrade',
  'Centrifugal Compressor C-101',
  'Unit 200',
  'Modification',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '30 days',
  'In Progress',
  u.id
FROM users u
WHERE u.email = 'manager@osos.com'
LIMIT 1;

-- Insert sample SDS
INSERT INTO psds_sds (sds_number, product_name, manufacturer, version, revision_date, ghs_classification, signal_word, status, created_by)
SELECT 
  'SDS-2024-001',
  'Sodium Hydroxide Solution 50%',
  'Chemical Corp',
  '1.0',
  CURRENT_DATE,
  'Corrosive',
  'Danger',
  'Approved',
  u.id
FROM users u
WHERE u.email = 'manager@osos.com'
LIMIT 1;

-- Insert sample SCE
INSERT INTO rtsb_sce (equipment_tag, equipment_name, unit, equipment_type, criticality, barrier_type, status, last_inspection, next_inspection, integrity_score)
VALUES
  ('PSV-101', 'Pressure Safety Valve', 'Unit 100', 'Safety Valve', 'High', 'Hard', 'Active', CURRENT_DATE - INTERVAL '30 days', CURRENT_DATE + INTERVAL '60 days', 95),
  ('ESD-201', 'Emergency Shutdown System', 'Unit 200', 'Control System', 'High', 'Soft', 'Active', CURRENT_DATE - INTERVAL '15 days', CURRENT_DATE + INTERVAL '75 days', 98);
