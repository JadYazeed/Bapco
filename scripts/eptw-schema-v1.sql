-- Electronic Permit to Work (EPTW) Database Schema
-- Version 1.0

-- ============================================
-- CORE PERMIT TABLES
-- ============================================

-- Safe Work Permits
CREATE TABLE IF NOT EXISTS eptw_permits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_number VARCHAR(50) UNIQUE NOT NULL,
  permit_type VARCHAR(50) NOT NULL, -- 'Cold Work', 'Hot Work', 'Confined Space', 'Line Break', 'Extended'
  work_order_number VARCHAR(50),
  job_purpose VARCHAR(100), -- 'Routine Maintenance', 'T&I', 'Project', 'EDC', 'PMT'
  work_title VARCHAR(255) NOT NULL,
  work_description TEXT,
  location VARCHAR(255) NOT NULL,
  plant_area VARCHAR(100),
  equipment_tag VARCHAR(100),
  
  -- Scheduling
  planned_start_date TIMESTAMP,
  planned_end_date TIMESTAMP,
  actual_start_date TIMESTAMP,
  actual_end_date TIMESTAMP,
  duration_hours INTEGER,
  shift VARCHAR(50), -- '8-hour', '12-hour', 'Extended'
  
  -- Status and workflow
  status VARCHAR(50) NOT NULL DEFAULT 'Draft', -- 'Draft', 'Under Review', 'Approved', 'Issued', 'In Progress', 'Suspended', 'Closed', 'Cancelled'
  priority VARCHAR(50) DEFAULT 'Normal', -- 'Emergency', 'Urgent', 'Normal', 'Routine'
  
  -- Risk assessment
  risk_level VARCHAR(50), -- 'Extreme', 'High', 'Medium', 'Low', 'Very Low'
  risk_score INTEGER,
  cumulative_risk_score INTEGER,
  
  -- Personnel
  scheduling_authority_id UUID,
  scheduling_authority_name VARCHAR(255),
  approving_authority_id UUID,
  approving_authority_name VARCHAR(255),
  issuing_authority_id UUID,
  issuing_authority_name VARCHAR(255),
  receiving_authority_id UUID,
  receiving_authority_name VARCHAR(255),
  
  -- Integration references
  moc_id VARCHAR(50), -- Management of Change ID
  esd_bypass_id VARCHAR(50),
  parent_permit_id UUID REFERENCES eptw_permits(id),
  
  -- GPS/GIS
  gps_latitude DECIMAL(10, 8),
  gps_longitude DECIMAL(11, 8),
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_by UUID,
  updated_by UUID,
  
  -- Audit
  issued_at TIMESTAMP,
  closed_at TIMESTAMP,
  cancelled_at TIMESTAMP,
  cancellation_reason TEXT,
  
  CONSTRAINT fk_parent_permit FOREIGN KEY (parent_permit_id) REFERENCES eptw_permits(id) ON DELETE SET NULL
);

-- Permit Certificates (Hot Work, Confined Space, Crane, etc.)
CREATE TABLE IF NOT EXISTS eptw_certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  certificate_type VARCHAR(50) NOT NULL, -- 'Hot Work', 'Confined Space', 'Crane', 'Excavation', 'Diving', 'Road Closure', 'Special Hazard', 'ICC'
  certificate_number VARCHAR(50) UNIQUE NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Draft',
  
  -- Certificate-specific data (JSON for flexibility)
  certificate_data JSONB,
  
  -- Validity
  valid_from TIMESTAMP,
  valid_until TIMESTAMP,
  
  -- Authorities
  authorized_by_id UUID,
  authorized_by_name VARCHAR(255),
  authorized_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- JSA/RAMS TABLES
-- ============================================

-- Job Safety Analysis / Risk Assessment Method Statement
CREATE TABLE IF NOT EXISTS eptw_jsa_rams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  jsa_rams_number VARCHAR(50) UNIQUE NOT NULL,
  type VARCHAR(50) NOT NULL, -- 'JSA', 'RAMS', 'Both'
  status VARCHAR(50) NOT NULL DEFAULT 'Draft', -- 'Draft', 'Under Review', 'Approved', 'Rejected'
  
  -- Risk assessment
  overall_risk_before VARCHAR(50),
  overall_risk_after VARCHAR(50),
  risk_matrix_size VARCHAR(10) DEFAULT '5x5',
  
  -- Team
  team_members JSONB, -- Array of team member objects
  
  -- Approval
  approved_by_id UUID,
  approved_by_name VARCHAR(255),
  approved_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- JSA/RAMS Tasks
CREATE TABLE IF NOT EXISTS eptw_jsa_tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  jsa_rams_id UUID NOT NULL REFERENCES eptw_jsa_rams(id) ON DELETE CASCADE,
  task_sequence INTEGER NOT NULL,
  task_description TEXT NOT NULL,
  
  -- Risk before controls
  likelihood_before INTEGER, -- 1-5
  severity_before INTEGER, -- 1-5
  risk_score_before INTEGER,
  risk_level_before VARCHAR(50),
  
  -- Controls
  hazards JSONB, -- Array of hazard objects
  controls JSONB, -- Array of control measure objects
  
  -- Risk after controls
  likelihood_after INTEGER,
  severity_after INTEGER,
  risk_score_after INTEGER,
  risk_level_after VARCHAR(50),
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- ISOLATION & LOTO TABLES
-- ============================================

-- Isolation Plans
CREATE TABLE IF NOT EXISTS eptw_isolation_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  plan_number VARCHAR(50) UNIQUE NOT NULL,
  plan_name VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Draft', -- 'Draft', 'Approved', 'Active', 'Completed', 'LTI'
  
  -- Type
  isolation_type VARCHAR(50), -- 'Mechanical', 'Process', 'Electrical', 'Combined'
  is_long_term BOOLEAN DEFAULT FALSE,
  lti_review_date TIMESTAMP,
  
  -- P&ID references
  pid_references JSONB, -- Array of P&ID document references
  
  -- Risk
  risk_level VARCHAR(50),
  
  -- Approval
  approved_by_id UUID,
  approved_by_name VARCHAR(255),
  approved_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Isolation Points
CREATE TABLE IF NOT EXISTS eptw_isolation_points (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  isolation_plan_id UUID NOT NULL REFERENCES eptw_isolation_plans(id) ON DELETE CASCADE,
  point_sequence INTEGER NOT NULL,
  
  -- Point identification
  equipment_tag VARCHAR(100) NOT NULL,
  equipment_description VARCHAR(255),
  isolation_type VARCHAR(50), -- 'Valve', 'Blind', 'Spool', 'Electrical Switch', 'Circuit Breaker'
  voltage_level VARCHAR(50), -- For electrical: 'Low Voltage', 'High Voltage (>480V)'
  
  -- Location
  pid_reference VARCHAR(100),
  location_description TEXT,
  gps_latitude DECIMAL(10, 8),
  gps_longitude DECIMAL(11, 8),
  
  -- Status
  status VARCHAR(50) DEFAULT 'Planned', -- 'Planned', 'Isolated', 'Tagged', 'Verified', 'De-isolated', 'Unable to Implement'
  unable_reason TEXT,
  
  -- LOTO details
  lock_numbers JSONB, -- Array of lock numbers
  tag_numbers JSONB, -- Array of tag numbers
  key_safe_number VARCHAR(50),
  
  -- Verification
  isolated_by_id UUID,
  isolated_by_name VARCHAR(255),
  isolated_at TIMESTAMP,
  verified_by_id UUID,
  verified_by_name VARCHAR(255),
  verified_at TIMESTAMP,
  verification_gps_latitude DECIMAL(10, 8),
  verification_gps_longitude DECIMAL(11, 8),
  
  -- De-isolation
  de_isolated_by_id UUID,
  de_isolated_by_name VARCHAR(255),
  de_isolated_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- LOTO Forms
CREATE TABLE IF NOT EXISTS eptw_loto_forms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  isolation_plan_id UUID NOT NULL REFERENCES eptw_isolation_plans(id) ON DELETE CASCADE,
  form_number VARCHAR(50) UNIQUE NOT NULL,
  
  -- Details
  plant_location VARCHAR(255),
  equipment_name VARCHAR(255),
  reason_for_lockout TEXT,
  
  -- Personnel
  applied_by_id UUID,
  applied_by_name VARCHAR(255),
  applied_by_badge VARCHAR(50),
  applied_by_organization VARCHAR(255),
  applied_by_contact VARCHAR(50),
  applied_at TIMESTAMP,
  
  -- Lock details
  lock_numbers JSONB,
  personal_locks JSONB, -- Individual crew locks
  
  -- Removal
  removed_by_id UUID,
  removed_by_name VARCHAR(255),
  removed_at TIMESTAMP,
  
  -- Status
  status VARCHAR(50) DEFAULT 'Active', -- 'Active', 'Removed'
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- GAS TESTING TABLES
-- ============================================

-- Gas Testing Records
CREATE TABLE IF NOT EXISTS eptw_gas_tests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  certificate_id UUID REFERENCES eptw_certificates(id),
  test_number VARCHAR(50) UNIQUE NOT NULL,
  
  -- Test details
  test_type VARCHAR(50), -- 'Initial', 'Periodic', 'Renewal', 'Continuous'
  test_location VARCHAR(255),
  
  -- Gas tester
  tester_id UUID,
  tester_name VARCHAR(255),
  tester_badge VARCHAR(50),
  tester_certification_valid BOOLEAN DEFAULT TRUE,
  tester_certification_expiry TIMESTAMP,
  
  -- Device
  device_number VARCHAR(50),
  device_calibration_status VARCHAR(50),
  device_calibration_date TIMESTAMP,
  
  -- Readings
  oxygen_percentage DECIMAL(5, 2),
  lel_percentage DECIMAL(5, 2),
  h2s_ppm DECIMAL(8, 2),
  co_ppm DECIMAL(8, 2),
  other_gases JSONB,
  
  -- Limits and status
  within_limits BOOLEAN,
  test_result VARCHAR(50), -- 'Pass', 'Fail', 'Conditional'
  comments TEXT,
  
  -- GPS/Time
  test_timestamp TIMESTAMP DEFAULT NOW(),
  gps_latitude DECIMAL(10, 8),
  gps_longitude DECIMAL(11, 8),
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- JOINT SITE INSPECTION TABLES
-- ============================================

-- Joint Site Inspections
CREATE TABLE IF NOT EXISTS eptw_joint_inspections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  inspection_number VARCHAR(50) UNIQUE NOT NULL,
  
  -- Participants
  issuing_authority_id UUID,
  issuing_authority_name VARCHAR(255),
  receiving_authority_id UUID,
  receiving_authority_name VARCHAR(255),
  other_participants JSONB,
  
  -- Inspection details
  inspection_timestamp TIMESTAMP DEFAULT NOW(),
  duration_minutes INTEGER,
  
  -- GPS verification
  gps_latitude DECIMAL(10, 8),
  gps_longitude DECIMAL(11, 8),
  location_verified BOOLEAN DEFAULT FALSE,
  
  -- Checklist
  checklist_items JSONB, -- Array of checklist item objects
  hazards_identified JSONB,
  additional_controls JSONB,
  
  -- Photos/Videos
  attachments JSONB, -- Array of attachment URLs
  
  -- Status
  status VARCHAR(50) DEFAULT 'Completed', -- 'Scheduled', 'In Progress', 'Completed'
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- SIMOPS TABLES
-- ============================================

-- SIMOPS Conflicts
CREATE TABLE IF NOT EXISTS eptw_simops_conflicts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  conflicting_permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  
  -- Conflict details
  conflict_type VARCHAR(50), -- 'Time', 'Location', 'Risk', 'Resource'
  conflict_severity VARCHAR(50), -- 'Prohibited', 'Restricted', 'Allowed'
  distance_meters DECIMAL(10, 2),
  
  -- Resolution
  resolution_status VARCHAR(50) DEFAULT 'Unresolved', -- 'Unresolved', 'Mitigated', 'Approved', 'Rescheduled'
  resolution_notes TEXT,
  resolved_by_id UUID,
  resolved_by_name VARCHAR(255),
  resolved_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- COMPETENCY & CERTIFICATION TABLES
-- ============================================

-- User Competencies
CREATE TABLE IF NOT EXISTS eptw_user_competencies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  user_name VARCHAR(255) NOT NULL,
  badge_number VARCHAR(50),
  organization VARCHAR(255),
  is_contractor BOOLEAN DEFAULT FALSE,
  
  -- Competency details
  competency_type VARCHAR(100) NOT NULL, -- 'Permit Issuer', 'Permit Receiver', 'Gas Tester', 'Approving Authority', etc.
  competency_level VARCHAR(50), -- 'Level 1', 'Level 2', 'Level 3', etc.
  authorized_areas JSONB, -- Array of authorized plant areas
  
  -- Certification
  certification_number VARCHAR(50),
  certification_date TIMESTAMP,
  expiry_date TIMESTAMP,
  is_valid BOOLEAN DEFAULT TRUE,
  
  -- Training
  training_records JSONB,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  
  UNIQUE(user_id, competency_type)
);

-- ============================================
-- WORKFLOW & AUDIT TABLES
-- ============================================

-- Permit Workflow History
CREATE TABLE IF NOT EXISTS eptw_workflow_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID NOT NULL REFERENCES eptw_permits(id) ON DELETE CASCADE,
  
  -- Action details
  action_type VARCHAR(50) NOT NULL, -- 'Created', 'Submitted', 'Approved', 'Rejected', 'Issued', 'Suspended', 'Closed', 'Cancelled'
  from_status VARCHAR(50),
  to_status VARCHAR(50),
  
  -- Actor
  actor_id UUID,
  actor_name VARCHAR(255),
  actor_role VARCHAR(100),
  
  -- Details
  comments TEXT,
  attachments JSONB,
  
  -- Metadata
  action_timestamp TIMESTAMP DEFAULT NOW()
);

-- Permit Audit Log
CREATE TABLE IF NOT EXISTS eptw_audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  permit_id UUID REFERENCES eptw_permits(id) ON DELETE CASCADE,
  
  -- Audit details
  table_name VARCHAR(100),
  record_id UUID,
  action_type VARCHAR(50), -- 'INSERT', 'UPDATE', 'DELETE'
  
  -- Changes
  old_values JSONB,
  new_values JSONB,
  
  -- Actor
  user_id UUID,
  user_name VARCHAR(255),
  
  -- Metadata
  audit_timestamp TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- TEMPLATES & CONFIGURATION
-- ============================================

-- Permit Templates
CREATE TABLE IF NOT EXISTS eptw_permit_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_name VARCHAR(255) NOT NULL,
  template_type VARCHAR(50) NOT NULL,
  description TEXT,
  
  -- Template data
  template_data JSONB,
  
  -- Authorization
  is_active BOOLEAN DEFAULT TRUE,
  validity_days INTEGER,
  authorized_at TIMESTAMP,
  authorized_by_id UUID,
  authorized_by_name VARCHAR(255),
  
  -- Usage stats
  usage_count INTEGER DEFAULT 0,
  last_used_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Isolation Templates
CREATE TABLE IF NOT EXISTS eptw_isolation_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_name VARCHAR(255) NOT NULL,
  equipment_type VARCHAR(100),
  description TEXT,
  
  -- Template data
  isolation_points JSONB,
  
  -- Authorization
  is_active BOOLEAN DEFAULT TRUE,
  validity_days INTEGER,
  authorized_at TIMESTAMP,
  
  -- Usage stats
  usage_count INTEGER DEFAULT 0,
  last_used_at TIMESTAMP,
  
  -- Metadata
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================

CREATE INDEX IF NOT EXISTS idx_permits_status ON eptw_permits(status);
CREATE INDEX IF NOT EXISTS idx_permits_permit_type ON eptw_permits(permit_type);
CREATE INDEX IF NOT EXISTS idx_permits_location ON eptw_permits(location);
CREATE INDEX IF NOT EXISTS idx_permits_planned_start ON eptw_permits(planned_start_date);
CREATE INDEX IF NOT EXISTS idx_permits_created_at ON eptw_permits(created_at);
CREATE INDEX IF NOT EXISTS idx_certificates_permit_id ON eptw_certificates(permit_id);
CREATE INDEX IF NOT EXISTS idx_jsa_rams_permit_id ON eptw_jsa_rams(permit_id);
CREATE INDEX IF NOT EXISTS idx_isolation_plans_permit_id ON eptw_isolation_plans(permit_id);
CREATE INDEX IF NOT EXISTS idx_gas_tests_permit_id ON eptw_gas_tests(permit_id);
CREATE INDEX IF NOT EXISTS idx_joint_inspections_permit_id ON eptw_joint_inspections(permit_id);
CREATE INDEX IF NOT EXISTS idx_workflow_history_permit_id ON eptw_workflow_history(permit_id);
CREATE INDEX IF NOT EXISTS idx_user_competencies_user_id ON eptw_user_competencies(user_id);
CREATE INDEX IF NOT EXISTS idx_user_competencies_expiry ON eptw_user_competencies(expiry_date);
