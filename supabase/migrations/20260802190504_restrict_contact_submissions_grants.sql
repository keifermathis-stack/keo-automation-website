/*
  # Restrict contact submissions grants

  The site only ever inserts into this table from the browser. Reading, updating
  and deleting inquiries is an owner-only operation performed with the service
  role, which bypasses grants and RLS. Remove the unused privileges from the
  public roles so RLS is not the only thing standing in the way.
*/

REVOKE SELECT, UPDATE, DELETE ON public.contact_submissions FROM anon;
REVOKE SELECT, UPDATE, DELETE ON public.contact_submissions FROM authenticated;
GRANT INSERT ON public.contact_submissions TO anon, authenticated;
