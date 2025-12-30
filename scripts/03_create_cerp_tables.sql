-- QHSE Database Schema - Part 3: CERP (Crisis Emergency Response Planning)

-- Emergency scenarios
CREATE TABLE IF NOT EXISTS cerp_scenarios (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('Fire', 'Chemical Spill', 'Medical Emergency', 'Natural Disaster', 'Security Threat', 'Equipment Failure')),
  severity TEXT NOT NULL CHECK (severity IN ('Low', 'Medium', 'High', 'Critical')),
  description TEXT,
  response_procedures TEXT,
  required_resources TEXT,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Under Review', 'Archived')),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Emergency drills
CREATE TABLE IF NOT EXISTS cerp_drills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  scenario_id UUID REFERENCES cerp_scenarios(id),
  drill_name TEXT NOT NULL,
  scheduled_date TIMESTAMPTZ NOT NULL,
  location TEXT NOT NULL,
  participants_expected INTEGER,
  participants_actual INTEGER,
  duration_minutes INTEGER,
  status TEXT NOT NULL DEFAULT 'Scheduled' CHECK (status IN ('Scheduled', 'In Progress', 'Completed', 'Cancelled')),
  performance_score DECIMAL(3,1),
  lessons_learned TEXT,
  action_items TEXT,
  conducted_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE cerp_scenarios ENABLE ROW LEVEL SECURITY;
ALTER TABLE cerp_drills ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view all scenarios" ON cerp_scenarios FOR SELECT USING (true);
CREATE POLICY "Managers can manage scenarios" ON cerp_scenarios FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('manager', 'admin'))
);

CREATE POLICY "Users can view all drills" ON cerp_drills FOR SELECT USING (true);
CREATE POLICY "Supervisors can manage drills" ON cerp_drills FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('supervisor', 'manager', 'admin'))
);
