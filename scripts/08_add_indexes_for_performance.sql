-- Add indexes to improve query performance for BBSM observations
CREATE INDEX IF NOT EXISTS idx_bbsm_observations_created_at ON bbsm_observations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bbsm_observations_status ON bbsm_observations(status);
CREATE INDEX IF NOT EXISTS idx_bbsm_observations_type ON bbsm_observations(type);
CREATE INDEX IF NOT EXISTS idx_bbsm_observations_severity ON bbsm_observations(severity);
CREATE INDEX IF NOT EXISTS idx_bbsm_observations_observer_id ON bbsm_observations(observer_id);

-- Add indexes for other frequently queried tables
CREATE INDEX IF NOT EXISTS idx_bbsm_action_items_status ON bbsm_action_items(status);
CREATE INDEX IF NOT EXISTS idx_bbsm_action_items_due_date ON bbsm_action_items(due_date);
CREATE INDEX IF NOT EXISTS idx_cerp_drills_status ON cerp_drills(status);
CREATE INDEX IF NOT EXISTS idx_pssr_reviews_status ON pssr_reviews(status);

-- Add composite indexes for common filter combinations
CREATE INDEX IF NOT EXISTS idx_bbsm_observations_status_type ON bbsm_observations(status, type);
CREATE INDEX IF NOT EXISTS idx_bbsm_observations_created_status ON bbsm_observations(created_at DESC, status);
