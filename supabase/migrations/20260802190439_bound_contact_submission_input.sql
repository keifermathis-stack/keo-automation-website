/*
  # Bound contact submission input

  1. Constraints
     - name: 1-120 chars after trim
     - email: 1-254 chars, basic address shape
     - message: 1-5000 chars after trim
  2. Security
     - Replace the always-true INSERT policy with one that enforces the same bounds.
*/

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'contact_submissions_name_len') THEN
    ALTER TABLE contact_submissions
      ADD CONSTRAINT contact_submissions_name_len
      CHECK (char_length(btrim(name)) BETWEEN 1 AND 120);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'contact_submissions_email_shape') THEN
    ALTER TABLE contact_submissions
      ADD CONSTRAINT contact_submissions_email_shape
      CHECK (char_length(btrim(email)) BETWEEN 3 AND 254 AND btrim(email) ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'contact_submissions_message_len') THEN
    ALTER TABLE contact_submissions
      ADD CONSTRAINT contact_submissions_message_len
      CHECK (char_length(btrim(message)) BETWEEN 1 AND 5000);
  END IF;
END $$;

DROP POLICY IF EXISTS "anon_insert_contact" ON contact_submissions;
CREATE POLICY "anon_insert_contact"
ON contact_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(name)) BETWEEN 1 AND 120
  AND char_length(btrim(email)) BETWEEN 3 AND 254
  AND btrim(email) ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND char_length(btrim(message)) BETWEEN 1 AND 5000
);
