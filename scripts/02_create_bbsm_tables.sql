-- QHSE Database Schema - Part 2: BBSM (Behavior-Based Safety Management)

-- Observations table
CREATE TABLE IF NOT EXISTS bbsm_observations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  observer_id UUID REFERENCES users(id),
  observation_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  location TEXT NOT NULL,
  department_id UUID REFERENCES departments(id),
  category TEXT NOT NULL CHECK (category IN ('PPE Usage', 'Housekeeping', 'Equipment', 'Procedures', 'Ergonomics', 'Other')),
  type TEXT NOT NULL CHECK (type IN ('Safe', 'At-Risk')),
  severity TEXT CHECK (severity IN ('Low', 'Medium', 'High', 'Critical')),
  description TEXT NOT NULL,
  immediate_action TEXT,
  status TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'In Progress', 'Closed')),
  region TEXT,
  country TEXT,
  site TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Action items from observations
CREATE TABLE IF NOT EXISTS bbsm_action_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  observation_id UUID REFERENCES bbsm_observations(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  assigned_to UUID REFERENCES users(id),
  due_date DATE,
  priority TEXT CHECK (priority IN ('Low', 'Medium', 'High', 'Critical')),
  status TEXT NOT NULL DEFAULT 'Open' CHECK (status IN ('Open', 'In Progress', 'Completed', 'Overdue')),
  completed_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE bbsm_observations ENABLE ROW LEVEL SECURITY;
ALTER TABLE bbsm_action_items ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view all observations" ON bbsm_observations FOR SELECT USING (true);
CREATE POLICY "Users can create observations" ON bbsm_observations FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can update own observations" ON bbsm_observations FOR UPDATE USING (observer_id = auth.uid());

CREATE POLICY "Users can view all action items" ON bbsm_action_items FOR SELECT USING (true);
CREATE POLICY "Users can create action items" ON bbsm_action_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Assigned users can update action items" ON bbsm_action_items FOR UPDATE USING (assigned_to = auth.uid());
