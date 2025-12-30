-- EPTW Seed Data with Dummy Records
-- Version 1.0

-- ============================================
-- SEED USER COMPETENCIES
-- ============================================

INSERT INTO eptw_user_competencies (user_id, user_name, badge_number, organization, is_contractor, competency_type, competency_level, authorized_areas, certification_number, certification_date, expiry_date, is_valid)
VALUES
  (gen_random_uuid(), 'John Smith', 'EMP001', 'Operations', FALSE, 'Permit Issuer', 'Level 3', '["Plant A", "Plant B", "Utilities"]', 'PI-2024-001', '2024-01-15', '2025-01-15', TRUE),
  (gen_random_uuid(), 'Sarah Johnson', 'EMP002', 'Maintenance', FALSE, 'Permit Receiver', 'Level 2', '["Plant A", "Plant C"]', 'PR-2024-002', '2024-02-20', '2025-02-20', TRUE),
  (gen_random_uuid(), 'Mike Davis', 'EMP003', 'Safety', FALSE, 'Gas Tester', 'Certified', '["All Areas"]', 'GT-2024-003', '2024-03-10', '2025-03-10', TRUE),
  (gen_random_uuid(), 'Emily Chen', 'EMP004', 'Engineering', FALSE, 'Approving Authority', 'Level 4', '["Plant A", "Plant B", "Plant C"]', 'AA-2024-004', '2024-01-05', '2025-01-05', TRUE),
  (gen_random_uuid(), 'Robert Wilson', 'CTR001', 'ABC Contractors', TRUE, 'Permit Receiver', 'Level 1', '["Plant A"]', 'PR-2024-005', '2024-04-01', '2025-04-01', TRUE),
  (gen_random_uuid(), 'Lisa Martinez', 'EMP005', 'Operations', FALSE, 'Issuing Authority', 'Level 3', '["Plant B", "Utilities"]', 'IA-2024-006', '2024-02-15', '2025-02-15', TRUE);

-- ============================================
-- SEED PERMIT TEMPLATES
-- ============================================

INSERT INTO eptw_permit_templates (template_name, template_type, description, template_data, is_active, validity_days, authorized_at, usage_count)
VALUES
  ('Standard Cold Work', 'Cold Work', 'Template for routine cold work activities', '{"default_duration": 8, "required_certificates": [], "standard_controls": ["PPE Required", "Area Barricaded"]}', TRUE, 7, NOW(), 45),
  ('Hot Work - Welding', 'Hot Work', 'Template for welding and cutting operations', '{"default_duration": 4, "required_certificates": ["Hot Work Certificate"], "standard_controls": ["Fire Watch", "Fire Extinguisher", "Gas Test"]}', TRUE, 7, NOW(), 32),
  ('Confined Space Entry', 'Confined Space', 'Template for confined space entry work', '{"default_duration": 6, "required_certificates": ["Confined Space Certificate"], "standard_controls": ["Continuous Gas Monitoring", "Rescue Equipment", "Entry Attendant"]}', TRUE, 7, NOW(), 18),
  ('Line Break - Hydrocarbon', 'Line Break', 'Template for breaking hydrocarbon lines', '{"default_duration": 8, "required_certificates": ["Hot Work Certificate", "ICC"], "standard_controls": ["Isolation Verified", "Depressurized", "Drained", "Purged"]}', TRUE, 7, NOW(), 12),
  ('Crane Operations', 'Cold Work', 'Template for crane lifting operations', '{"default_duration": 8, "required_certificates": ["Crane Certificate"], "standard_controls": ["Lift Plan", "Rigging Inspection", "Area Clearance"]}', TRUE, 7, NOW(), 28),
  ('Excavation Work', 'Cold Work', 'Template for excavation and digging', '{"default_duration": 8, "required_certificates": ["Excavation Certificate"], "standard_controls": ["Underground Services Located", "Shoring Plan", "Safe Digging Techniques"]}', TRUE, 7, NOW(), 15);

-- ============================================
-- SEED PERMITS
-- ============================================

INSERT INTO eptw_permits (
  permit_number, permit_type, work_order_number, job_purpose, work_title, work_description,
  location, plant_area, equipment_tag, planned_start_date, planned_end_date, duration_hours,
  shift, status, priority, risk_level, risk_score, cumulative_risk_score,
  scheduling_authority_name, approving_authority_name, issuing_authority_name, receiving_authority_name,
  gps_latitude, gps_longitude
)
VALUES
  ('SWP-2025-001', 'Cold Work', 'WO-12345', 'Routine Maintenance', 'Pump P-101 Bearing Replacement', 'Replace worn bearings on cooling water pump P-101', 'Plant A - Cooling Water', 'Plant A', 'P-101', NOW() + INTERVAL '2 days', NOW() + INTERVAL '2 days 8 hours', 8, '8-hour', 'Approved', 'Normal', 'Low', 4, 4, 'John Smith', 'Emily Chen', 'Lisa Martinez', 'Sarah Johnson', 26.0667, 50.5577),
  
  ('SWP-2025-002', 'Hot Work', 'WO-12346', 'T&I', 'Weld Repair on Tank T-205', 'Repair crack on storage tank T-205 shell', 'Plant B - Tank Farm', 'Plant B', 'T-205', NOW() + INTERVAL '3 days', NOW() + INTERVAL '3 days 6 hours', 6, '8-hour', 'Issued', 'Urgent', 'High', 16, 20, 'John Smith', 'Emily Chen', 'John Smith', 'Robert Wilson', 26.0670, 50.5580),
  
  ('SWP-2025-003', 'Confined Space', 'WO-12347', 'Routine Maintenance', 'Vessel V-301 Internal Inspection', 'Annual internal inspection of pressure vessel V-301', 'Plant C - Process Area', 'Plant C', 'V-301', NOW() + INTERVAL '5 days', NOW() + INTERVAL '5 days 10 hours', 10, '12-hour', 'Under Review', 'Normal', 'Medium', 9, 12, 'John Smith', 'Emily Chen', NULL, NULL, 26.0665, 50.5575),
  
  ('SWP-2025-004', 'Line Break', 'WO-12348', 'Project', 'Install Flow Meter on Line L-401', 'Install new flow meter on crude oil line L-401', 'Plant A - Process Unit', 'Plant A', 'L-401', NOW() + INTERVAL '7 days', NOW() + INTERVAL '7 days 8 hours', 8, '8-hour', 'Draft', 'Normal', 'High', 15, 15, 'John Smith', NULL, NULL, NULL, 26.0668, 50.5578),
  
  ('SWP-2025-005', 'Cold Work', 'WO-12349', 'Routine Maintenance', 'Valve V-502 Actuator Replacement', 'Replace pneumatic actuator on control valve V-502', 'Utilities - Instrument Air', 'Utilities', 'V-502', NOW() + INTERVAL '1 day', NOW() + INTERVAL '1 day 4 hours', 4, '8-hour', 'Issued', 'Normal', 'Low', 3, 3, 'John Smith', 'Emily Chen', 'Lisa Martinez', 'Sarah Johnson', 26.0669, 50.5579),
  
  ('SWP-2025-006', 'Hot Work', 'WO-12350', 'EDC', 'Pipe Cutting for New Connection', 'Cut and prepare pipe for new instrument connection', 'Plant B - Utilities', 'Plant B', 'P-601', NOW() + INTERVAL '4 days', NOW() + INTERVAL '4 days 6 hours', 6, '8-hour', 'Approved', 'Normal', 'Medium', 12, 14, 'John Smith', 'Emily Chen', 'John Smith', NULL, 26.0671, 50.5581),
  
  ('SWP-2025-007', 'Extended', 'WO-12351', 'T&I', 'Heat Exchanger HX-701 Tube Cleaning', 'Clean tubes in heat exchanger HX-701 during turnaround', 'Plant A - Heat Exchange', 'Plant A', 'HX-701', NOW() + INTERVAL '10 days', NOW() + INTERVAL '17 days', 168, 'Extended', 'Under Review', 'Normal', 'Medium', 8, 10, 'John Smith', 'Emily Chen', NULL, NULL, 26.0666, 50.5576),
  
  ('SWP-2025-008', 'Cold Work', 'WO-12352', 'Routine Maintenance', 'Motor M-801 Alignment Check', 'Check and adjust alignment on compressor motor M-801', 'Plant C - Compression', 'Plant C', 'M-801', NOW() + INTERVAL '6 days', NOW() + INTERVAL '6 days 6 hours', 6, '8-hour', 'Approved', 'Normal', 'Low', 5, 5, 'John Smith', 'Emily Chen', 'Lisa Martinez', NULL, 26.0664, 50.5574);

-- ============================================
-- SEED CERTIFICATES
-- ============================================

INSERT INTO eptw_certificates (permit_id, certificate_type, certificate_number, status, certificate_data, valid_from, valid_until)
SELECT 
  id,
  'Hot Work Certificate',
  'HWC-2025-' || LPAD((ROW_NUMBER() OVER (ORDER BY created_at))::TEXT, 3, '0'),
  'Approved',
  '{"ignition_sources": ["Welding", "Cutting"], "fire_watch_required": true, "extinguisher_type": "CO2", "hot_work_area_cleared": true}',
  planned_start_date,
  planned_end_date
FROM eptw_permits
WHERE permit_type = 'Hot Work';

INSERT INTO eptw_certificates (permit_id, certificate_type, certificate_number, status, certificate_data, valid_from, valid_until)
SELECT 
  id,
  'Confined Space Certificate',
  'CSC-2025-' || LPAD((ROW_NUMBER() OVER (ORDER BY created_at))::TEXT, 3, '0'),
  'Under Review',
  '{"space_type": "Pressure Vessel", "risk_level": "High", "entry_attendant_required": true, "rescue_equipment": ["Tripod", "Winch", "Harness"], "continuous_monitoring": true}',
  planned_start_date,
  planned_end_date
FROM eptw_permits
WHERE permit_type = 'Confined Space';

-- ============================================
-- SEED JSA/RAMS
-- ============================================

INSERT INTO eptw_jsa_rams (permit_id, jsa_rams_number, type, status, overall_risk_before, overall_risk_after, team_members)
SELECT 
  id,
  'JSA-2025-' || LPAD((ROW_NUMBER() OVER (ORDER BY created_at))::TEXT, 3, '0'),
  'JSA',
  CASE 
    WHEN status IN ('Approved', 'Issued') THEN 'Approved'
    WHEN status = 'Under Review' THEN 'Under Review'
    ELSE 'Draft'
  END,
  'High',
  'Low',
  '[{"name": "John Smith", "role": "Team Leader"}, {"name": "Sarah Johnson", "role": "Technician"}, {"name": "Mike Davis", "role": "Safety Observer"}]'::JSONB
FROM eptw_permits
WHERE permit_number IN ('SWP-2025-001', 'SWP-2025-002', 'SWP-2025-003', 'SWP-2025-005');

-- ============================================
-- SEED ISOLATION PLANS
-- ============================================

INSERT INTO eptw_isolation_plans (permit_id, plan_number, plan_name, status, isolation_type, risk_level, pid_references)
SELECT 
  id,
  'ISO-2025-' || LPAD((ROW_NUMBER() OVER (ORDER BY created_at))::TEXT, 3, '0'),
  'Isolation Plan for ' || work_title,
  CASE 
    WHEN status IN ('Issued', 'In Progress') THEN 'Active'
    WHEN status IN ('Approved') THEN 'Approved'
    ELSE 'Draft'
  END,
  'Mechanical',
  'Medium',
  '[{"pid_number": "P&ID-A-101", "revision": "C"}, {"pid_number": "P&ID-A-102", "revision": "B"}]'::JSONB
FROM eptw_permits
WHERE permit_type IN ('Line Break', 'Confined Space')
LIMIT 3;

-- ============================================
-- SEED GAS TESTS
-- ============================================

INSERT INTO eptw_gas_tests (
  permit_id, test_number, test_type, test_location, tester_name, tester_badge,
  tester_certification_valid, device_number, device_calibration_status,
  oxygen_percentage, lel_percentage, h2s_ppm, co_ppm, within_limits, test_result,
  test_timestamp, gps_latitude, gps_longitude
)
SELECT 
  id,
  'GT-2025-' || LPAD((ROW_NUMBER() OVER (ORDER BY created_at))::TEXT, 3, '0'),
  'Initial',
  location,
  'Mike Davis',
  'EMP003',
  TRUE,
  'GD-4567',
  'Calibrated',
  20.9,
  0.0,
  0.0,
  0.0,
  TRUE,
  'Pass',
  planned_start_date - INTERVAL '2 hours',
  gps_latitude,
  gps_longitude
FROM eptw_permits
WHERE permit_type IN ('Hot Work', 'Confined Space', 'Line Break')
AND status IN ('Issued', 'Approved');

-- ============================================
-- SEED JOINT INSPECTIONS
-- ============================================

INSERT INTO eptw_joint_inspections (
  permit_id, inspection_number, issuing_authority_name, receiving_authority_name,
  inspection_timestamp, duration_minutes, gps_latitude, gps_longitude, location_verified,
  checklist_items, hazards_identified, status
)
SELECT 
  id,
  'JSI-2025-' || LPAD((ROW_NUMBER() OVER (ORDER BY created_at))::TEXT, 3, '0'),
  issuing_authority_name,
  receiving_authority_name,
  planned_start_date - INTERVAL '4 hours',
  45,
  gps_latitude,
  gps_longitude,
  TRUE,
  '[
    {"item": "Work area inspected", "status": "Pass"},
    {"item": "Hazards identified", "status": "Pass"},
    {"item": "Controls in place", "status": "Pass"},
    {"item": "Emergency equipment available", "status": "Pass"}
  ]'::JSONB,
  '[
    {"hazard": "Slippery surface", "control": "Anti-slip mats installed"},
    {"hazard": "Overhead work", "control": "Barricades erected"}
  ]'::JSONB,
  'Completed'
FROM eptw_permits
WHERE status = 'Issued';

-- ============================================
-- SEED WORKFLOW HISTORY
-- ============================================

INSERT INTO eptw_workflow_history (permit_id, action_type, from_status, to_status, actor_name, actor_role, comments, action_timestamp)
SELECT 
  id,
  'Created',
  NULL,
  'Draft',
  scheduling_authority_name,
  'Scheduling Authority',
  'Permit created from work order ' || work_order_number,
  created_at
FROM eptw_permits;

INSERT INTO eptw_workflow_history (permit_id, action_type, from_status, to_status, actor_name, actor_role, comments, action_timestamp)
SELECT 
  id,
  'Submitted',
  'Draft',
  'Under Review',
  scheduling_authority_name,
  'Scheduling Authority',
  'Permit submitted for approval',
  created_at + INTERVAL '1 hour'
FROM eptw_permits
WHERE status IN ('Under Review', 'Approved', 'Issued');

INSERT INTO eptw_workflow_history (permit_id, action_type, from_status, to_status, actor_name, actor_role, comments, action_timestamp)
SELECT 
  id,
  'Approved',
  'Under Review',
  'Approved',
  approving_authority_name,
  'Approving Authority',
  'Permit approved - all requirements met',
  created_at + INTERVAL '3 hours'
FROM eptw_permits
WHERE status IN ('Approved', 'Issued');

INSERT INTO eptw_workflow_history (permit_id, action_type, from_status, to_status, actor_name, actor_role, comments, action_timestamp)
SELECT 
  id,
  'Issued',
  'Approved',
  'Issued',
  issuing_authority_name,
  'Issuing Authority',
  'Permit issued to work crew',
  created_at + INTERVAL '5 hours'
FROM eptw_permits
WHERE status = 'Issued';
