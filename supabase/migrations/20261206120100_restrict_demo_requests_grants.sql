/*
  # Restrict demo requests grants

  The browser only inserts demo requests. Remove read, update, and delete
  privileges from the public roles in addition to restricting access with RLS.
*/

REVOKE SELECT, UPDATE, DELETE ON public.demo_requests FROM anon;
REVOKE SELECT, UPDATE, DELETE ON public.demo_requests FROM authenticated;
GRANT INSERT ON public.demo_requests TO anon, authenticated;
