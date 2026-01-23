-- Create a public bucket named 'media'
INSERT INTO storage.buckets (id, name, public) 
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

-- Policy to allow anyone to read files (Public)
CREATE POLICY "Public Read Access"
ON storage.objects FOR SELECT
USING ( bucket_id = 'media' );

-- Policy to allow authenticated users (Agents/Drivers) to upload
CREATE POLICY "Auth Insert Access"
ON storage.objects FOR INSERT
WITH CHECK ( bucket_id = 'media' );
