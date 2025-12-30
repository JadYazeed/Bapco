-- QHSE Database Schema - Part 5: PSDS (Product Stewardship & Safety Datasheet)

-- Safety Data Sheets
CREATE TABLE IF NOT EXISTS psds_sds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sds_number TEXT UNIQUE NOT NULL,
  product_name TEXT NOT NULL,
  product_code TEXT,
  manufacturer TEXT NOT NULL,
  version TEXT NOT NULL,
  revision_date DATE NOT NULL,
  language TEXT DEFAULT 'English',
  ghs_classification TEXT,
  hazard_statements TEXT[],
  precautionary_statements TEXT[],
  signal_word TEXT CHECK (signal_word IN ('Danger', 'Warning', 'None')),
  status TEXT NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'Under Review', 'Approved', 'Expired')),
  expiry_date DATE,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- SDS sections (16 sections as per GHS)
CREATE TABLE IF NOT EXISTS psds_sds_sections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sds_id UUID REFERENCES psds_sds(id) ON DELETE CASCADE,
  section_number INTEGER NOT NULL CHECK (section_number BETWEEN 1 AND 16),
  section_title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- SDS reviews and updates
CREATE TABLE IF NOT EXISTS psds_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sds_id UUID REFERENCES psds_sds(id) ON DELETE CASCADE,
  review_type TEXT NOT NULL CHECK (review_type IN ('Scheduled', 'Regulatory Change', 'Product Change', 'Incident-driven')),
  review_date DATE NOT NULL,
  reviewer_id UUID REFERENCES users(id),
  findings TEXT,
  action_required BOOLEAN DEFAULT false,
  status TEXT NOT NULL CHECK (status IN ('Pending', 'In Progress', 'Completed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE psds_sds ENABLE ROW LEVEL SECURITY;
ALTER TABLE psds_sds_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE psds_reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view all SDS" ON psds_sds FOR SELECT USING (true);
CREATE POLICY "Authorized users can manage SDS" ON psds_sds FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('supervisor', 'manager', 'admin'))
);

CREATE POLICY "Users can view SDS sections" ON psds_sds_sections FOR SELECT USING (true);
CREATE POLICY "Authorized users can manage sections" ON psds_sds_sections FOR ALL USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('supervisor', 'manager', 'admin'))
);

CREATE POLICY "Users can view reviews" ON psds_reviews FOR SELECT USING (true);
CREATE POLICY "Reviewers can manage reviews" ON psds_reviews FOR ALL WITH CHECK (true);
