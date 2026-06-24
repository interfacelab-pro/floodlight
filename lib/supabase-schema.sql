-- Create match_polls table (stores vote tallies per match)
CREATE TABLE IF NOT EXISTS match_polls (
  id BIGSERIAL PRIMARY KEY,
  match_id BIGINT NOT NULL UNIQUE,
  home_votes INTEGER NOT NULL DEFAULT 0,
  away_votes INTEGER NOT NULL DEFAULT 0,
  draw_votes INTEGER NOT NULL DEFAULT 0,
  total_votes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create poll_votes table (tracks individual votes to prevent double-voting)
CREATE TABLE IF NOT EXISTS poll_votes (
  id BIGSERIAL PRIMARY KEY,
  match_id BIGINT NOT NULL REFERENCES match_polls(match_id) ON DELETE CASCADE,
  voter_id TEXT NOT NULL,
  vote TEXT NOT NULL CHECK (vote IN ('home', 'away', 'draw')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(match_id, voter_id)
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_poll_votes_match_voter ON poll_votes(match_id, voter_id);
CREATE INDEX IF NOT EXISTS idx_match_polls_match_id ON match_polls(match_id);

-- Daily digests table (auto-generated matchday recap articles)
CREATE TABLE IF NOT EXISTS daily_digests (
  id BIGSERIAL PRIMARY KEY,
  matchday INTEGER NOT NULL,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  date TEXT NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  matches_played INTEGER NOT NULL DEFAULT 0,
  goals_scored INTEGER NOT NULL DEFAULT 0,
  best_player TEXT,
  best_player_team TEXT,
  attendance TEXT,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_daily_digests_matchday ON daily_digests(matchday);
CREATE INDEX IF NOT EXISTS idx_daily_digests_date ON daily_digests(date);
CREATE INDEX IF NOT EXISTS idx_daily_digests_published ON daily_digests(published);

ALTER TABLE daily_digests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read digests" ON daily_digests
  FOR SELECT USING (true);
CREATE POLICY "Anyone can create digests" ON daily_digests
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update digests" ON daily_digests
  FOR UPDATE USING (true) WITH CHECK (true);

-- Row Level Security (allow public access via anon key)
ALTER TABLE match_polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE poll_votes ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read poll tallies
CREATE POLICY "Anyone can read match polls" ON match_polls
  FOR SELECT USING (true);

-- Allow anyone to read poll votes (needed to check if user has voted)
CREATE POLICY "Anyone can read poll votes" ON poll_votes
  FOR SELECT USING (true);

-- Allow anyone to insert votes
CREATE POLICY "Anyone can insert poll votes" ON poll_votes
  FOR INSERT WITH CHECK (true);

-- Allow anyone to update match polls (needed for the server API)
CREATE POLICY "Anyone can update match polls" ON match_polls
  FOR ALL USING (true);

-- Stadium guides (fan guide for World Cup 2026 venues)
CREATE TABLE IF NOT EXISTS stadiums (
  id BIGSERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  country TEXT NOT NULL,
  address TEXT NOT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  image_url TEXT,
  description TEXT NOT NULL DEFAULT '',
  capacity INTEGER NOT NULL DEFAULT 0,
  matches_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_stadiums_slug ON stadiums(slug);

-- Stadium spots (bars, restaurants, fan zones, transport, etc.)
CREATE TABLE IF NOT EXISTS stadium_spots (
  id BIGSERIAL PRIMARY KEY,
  stadium_id BIGINT NOT NULL REFERENCES stadiums(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('bar', 'restaurant', 'fan_zone', 'merch', 'transport', 'nightlife', 'attraction', 'tailgate', 'meetup')),
  phase TEXT NOT NULL CHECK (phase IN ('pre_match', 'post_match', 'anytime')),
  description TEXT NOT NULL DEFAULT '',
  distance TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  price_tier TEXT CHECK (price_tier IN ('$', '$$', '$$$', '$$$$')),
  crowd_level TEXT CHECK (crowd_level IN ('quiet', 'moderate', 'busy', 'packed')),
  hours TEXT,
  rating NUMERIC,
  map_link TEXT,
  featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_stadium_spots_stadium ON stadium_spots(stadium_id);
CREATE INDEX IF NOT EXISTS idx_stadium_spots_phase ON stadium_spots(phase);

ALTER TABLE stadiums ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read stadiums" ON stadiums
  FOR SELECT USING (true);
CREATE POLICY "Anyone can create stadiums" ON stadiums
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update stadiums" ON stadiums
  FOR UPDATE USING (true) WITH CHECK (true);

ALTER TABLE stadium_spots ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read stadium spots" ON stadium_spots
  FOR SELECT USING (true);
CREATE POLICY "Anyone can create stadium spots" ON stadium_spots
  FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update stadium spots" ON stadium_spots
  FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Anyone can delete stadium spots" ON stadium_spots
  FOR DELETE USING (true);
