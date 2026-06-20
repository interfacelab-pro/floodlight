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
