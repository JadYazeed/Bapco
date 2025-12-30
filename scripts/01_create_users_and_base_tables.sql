-- QHSE Database Schema - Part 1: Users and Base Tables
-- Create users and common lookup tables

-- Users table for authentication and profile
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  department TEXT,
  role TEXT NOT NULL CHECK (role IN ('operator', 'supervisor', 'manager', 'admin')),
  region TEXT,
  country TEXT,
  site TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Departments lookup
CREATE TABLE IF NOT EXISTS departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT UNIQUE NOT NULL,
  region TEXT,
  country TEXT,
  site TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert sample departments
INSERT INTO departments (name, region, country, site) VALUES
  ('Operations', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('Maintenance', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('HSE', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('Engineering', 'Middle East', 'Saudi Arabia', 'Riyadh Plant'),
  ('Production', 'Asia Pacific', 'Singapore', 'Jurong Island'),
  ('Quality Control', 'Asia Pacific', 'Singapore', 'Jurong Island'),
  ('Logistics', 'Europe', 'Netherlands', 'Rotterdam Terminal'),
  ('Administration', 'Europe', 'Netherlands', 'Rotterdam Terminal');

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users (users can read all, update own profile)
CREATE POLICY "Users can view all users" ON users FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for departments (all can read)
CREATE POLICY "Anyone can view departments" ON departments FOR SELECT USING (true);
