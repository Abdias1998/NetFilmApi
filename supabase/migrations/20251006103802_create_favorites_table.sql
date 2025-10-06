/*
  # Create favorites table for Netflix-like app

  1. New Tables
    - `favorites`
      - `id` (uuid, primary key) - Unique identifier for each favorite entry
      - `user_id` (uuid) - Reference to the user who favorited the movie
      - `movie_id` (integer) - TMDB movie ID
      - `movie_title` (text) - Movie title for quick reference
      - `movie_poster` (text) - Poster URL from TMDB
      - `created_at` (timestamptz) - When the movie was favorited

  2. Security
    - Enable RLS on `favorites` table
    - Add policy for authenticated users to read their own favorites
    - Add policy for authenticated users to insert their own favorites
    - Add policy for authenticated users to delete their own favorites
*/

CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  movie_id integer NOT NULL,
  movie_title text NOT NULL,
  movie_poster text,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, movie_id)
);

ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add to favorites"
  ON favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove from favorites"
  ON favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);