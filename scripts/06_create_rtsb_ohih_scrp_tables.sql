-- QHSE Database Schema - Part 6: RTSB, OHIH, SCRP

-- RTSB: Safety Critical Equipment
CREATE TABLE IF NOT EXISTS rtsb_sce (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_tag TEXT UNIQUE NOT NULL,
  equipment_name TEXT NOT NULL,
  unit TEXT NOT NULL,
  equipment_type TEXT NOT NULL,
  criticality TEXT NOT NULL CHECK (criticality IN ('High', 'Medium', 'Low')),
  barrier_type TEXT CHECK (barrier_type IN ('Hard', 'Soft')),
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive', 'Under Maintenance')),
  last_inspection DATE,
  next_inspection DATE,
  integrity_score INTEGER CHECK (integrity_score BETWEEN 0 AND 100),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- RTSB: Risk Register
CREATE TABLE IF NOT EXISTS rtsb_risks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  risk_id TEXT UNIQUE NOT NULL,
  hazard_description TEXT NOT NULL,
  consequence TEXT NOT NULL,
  likelihood TEXT NOT NULL CHECK (likelihood IN ('Rare', 'Unlikely', 'Possible', 'Likely', 'Almost Certain')),
  severity TEXT NOT NULL CHECK (severity IN ('Negligible', 'Minor', 'Moderate', 'Major', 'Catastrophic')),
  risk_level TEXT NOT NULL CHECK (risk_level IN ('Low', 'Medium', 'High', 'Very High')),
  unit TEXT NOT NULL,
  mitigation_measures TEXT,
  status TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'Under Review', 'Closed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- OHIH: Health Risk Assessments
CREATE TABLE IF NOT EXISTS ohih_health_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id TEXT UNIQUE NOT NULL,
  employee_id TEXT NOT NULL,
  assessment_type TEXT NOT NULL,
  assessment_date DATE NOT NULL,
  risk_level TEXT CHECK (risk_level IN ('Low', 'Medium', 'High')),
  findings TEXT,
  recommendations TEXT,
  follow_up_required BOOLEAN DEFAULT false,
  follow_up_date DATE,
  status TEXT NOT NULL DEFAULT 'Completed' CHECK (status IN ('Scheduled', 'In Progress', 'Completed')),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- SCRP: Compliance Reports
CREATE TABLE IF NOT EXISTS scrp_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  report_number TEXT UNIQUE NOT NULL,
  report_type TEXT NOT NULL,
  regulatory_body TEXT NOT NULL,
  reporting_period_start DATE NOT NULL,
  reporting_period_end DATE NOT NULL,
  submission_deadline DATE NOT NULL,
  submission_date DATE,
  status TEXT NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Under Review', 'Submitted', 'Approved')),
  prepared_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS for all tables
ALTER TABLE rtsb_sce ENABLE ROW LEVEL SECURITY;
ALTER TABLE rtsb_risks ENABLE ROW LEVEL SECURITY;
ALTER TABLE ohih_health_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE scrp_reports ENABLE ROW LEVEL SECURITY;

-- RLS Policies (all users can view, authorized users can manage)
CREATE POLICY "Users can view SCE" ON rtsb_sce FOR SELECT USING (true);
CREATE POLICY "Managers can manage SCE" ON rtsb_sce FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('manager', 'admin'))
);

CREATE POLICY "Users can view risks" ON rtsb_risks FOR SELECT USING (true);
CREATE POLICY "Users can manage risks" ON rtsb_risks FOR ALL WITH CHECK (true);

CREATE POLICY "Users can view health assessments" ON ohih_health_assessments FOR SELECT USING (true);
CREATE POLICY "HSE can manage assessments" ON ohih_health_assessments FOR ALL WITH CHECK (true);

CREATE POLICY "Users can view reports" ON scrp_reports FOR SELECT USING (true);
CREATE POLICY "Managers can manage reports" ON scrp_reports FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('manager', 'admin'))
);
