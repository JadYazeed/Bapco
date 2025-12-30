-- QHSE Database Schema - Part 4: PSSR (Pre Start-up Safety Review)

-- PSSR reviews
CREATE TABLE IF NOT EXISTS pssr_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_number TEXT UNIQUE NOT NULL,
  project_name TEXT NOT NULL,
  equipment_name TEXT NOT NULL,
  equipment_tag TEXT,
  unit TEXT NOT NULL,
  review_type TEXT NOT NULL CHECK (review_type IN ('New Installation', 'Modification', 'Restart', 'Major Maintenance')),
  start_date DATE NOT NULL,
  target_completion DATE NOT NULL,
  actual_completion DATE,
  status TEXT NOT NULL DEFAULT 'In Progress' CHECK (status IN ('Not Started', 'In Progress', 'Under Review', 'Approved', 'Rejected')),
  overall_progress INTEGER DEFAULT 0,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- PSSR checklist items
CREATE TABLE IF NOT EXISTS pssr_checklist_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID REFERENCES pssr_reviews(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  item_description TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT false,
  completed_by UUID REFERENCES users(id),
  completed_date TIMESTAMPTZ,
  comments TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- PSSR permits/approvals
CREATE TABLE IF NOT EXISTS pssr_permits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID REFERENCES pssr_reviews(id) ON DELETE CASCADE,
  permit_type TEXT NOT NULL,
  permit_number TEXT,
  required_by DATE,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Submitted', 'Approved', 'Rejected')),
  approver_id UUID REFERENCES users(id),
  approved_date TIMESTAMPTZ,
  comments TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE pssr_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE pssr_checklist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE pssr_permits ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view all PSSR reviews" ON pssr_reviews FOR SELECT USING (true);
CREATE POLICY "Users can create PSSR reviews" ON pssr_reviews FOR INSERT WITH CHECK (true);
CREATE POLICY "Managers can update PSSR reviews" ON pssr_reviews FOR UPDATE USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('manager', 'admin'))
);

CREATE POLICY "Users can view checklist items" ON pssr_checklist_items FOR SELECT USING (true);
CREATE POLICY "Users can manage checklist items" ON pssr_checklist_items FOR ALL WITH CHECK (true);

CREATE POLICY "Users can view permits" ON pssr_permits FOR SELECT USING (true);
CREATE POLICY "Managers can manage permits" ON pssr_permits FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('manager', 'admin'))
);
