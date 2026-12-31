BEGIN;
CREATE TABLE public.instagram_leads (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id text NOT NULL, actor_id text NOT NULL, username text,
 status text NOT NULL DEFAULT 'new' CHECK(status IN ('new','replied','follow_up','converted','closed')),
 last_dm_at timestamptz, last_seen_at timestamptz NOT NULL DEFAULT now(),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(account_id,actor_id)
);
CREATE TABLE public.instagram_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 account_id text NOT NULL, external_id text NOT NULL,
 lead_id uuid REFERENCES public.instagram_leads(id) ON DELETE CASCADE,
 kind text NOT NULL CHECK(kind IN ('dm','story_reply','story_mention','comment','mention')),
 body text, media_id text, occurred_at timestamptz NOT NULL,
 UNIQUE(account_id,kind,external_id)
);
CREATE INDEX instagram_events_lead_time ON public.instagram_events(lead_id,occurred_at DESC);
CREATE INDEX instagram_leads_account_time ON public.instagram_leads(account_id,last_seen_at DESC);
CREATE TABLE public.instagram_replies (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 event_id uuid NOT NULL REFERENCES public.instagram_events(id) ON DELETE CASCADE,
 lead_id uuid NOT NULL REFERENCES public.instagram_leads(id) ON DELETE CASCADE,
 mode text NOT NULL CHECK(mode IN ('dm','comment','private')),
 automated boolean NOT NULL DEFAULT false,
 body text NOT NULL, status text NOT NULL DEFAULT 'sending' CHECK(status IN ('sending','accepted','unverified','rejected')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX instagram_reply_once ON public.instagram_replies(event_id,mode);
CREATE UNIQUE INDEX instagram_auto_once ON public.instagram_replies(lead_id) WHERE automated;
CREATE TABLE public.instagram_conversion_links (
 token_hash text PRIMARY KEY, lead_id uuid NOT NULL REFERENCES public.instagram_leads(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL, used_at timestamptz
);
CREATE TABLE public.instagram_conversions (
 lead_id uuid PRIMARY KEY REFERENCES public.instagram_leads(id) ON DELETE CASCADE,
 student_id uuid NOT NULL UNIQUE REFERENCES public.users(id) ON DELETE CASCADE,
 converted_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.instagram_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instagram_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instagram_replies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instagram_conversion_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.instagram_conversions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.instagram_leads,public.instagram_events,public.instagram_replies,public.instagram_conversion_links,public.instagram_conversions FROM PUBLIC,anon,authenticated;
GRANT SELECT,INSERT,UPDATE,DELETE ON public.instagram_leads,public.instagram_events,public.instagram_replies,public.instagram_conversion_links,public.instagram_conversions TO service_role;

CREATE FUNCTION public.instagram_ingest(p_account text,p_actor text,p_username text,p_kind text,p_external text,p_body text,p_media text,p_at timestamptz)
RETURNS uuid LANGUAGE plpgsql SET search_path='' AS $$
DECLARE lid uuid; eid uuid;
BEGIN
 IF EXISTS(SELECT 1 FROM public.instagram_events WHERE account_id=p_account AND kind=p_kind AND external_id=p_external) THEN RETURN NULL; END IF;
 IF p_actor IS NOT NULL THEN
   INSERT INTO public.instagram_leads(account_id,actor_id,username,last_seen_at,last_dm_at)
   VALUES(p_account,p_actor,p_username,p_at,CASE WHEN p_kind IN ('dm','story_reply','story_mention') THEN p_at END)
   ON CONFLICT(account_id,actor_id) DO UPDATE SET
   username=CASE WHEN excluded.last_seen_at >= instagram_leads.last_seen_at THEN coalesce(excluded.username,instagram_leads.username) ELSE instagram_leads.username END,
   last_seen_at=greatest(instagram_leads.last_seen_at,excluded.last_seen_at),
   last_dm_at=greatest(instagram_leads.last_dm_at,excluded.last_dm_at)
   RETURNING id INTO lid;
 END IF;
 INSERT INTO public.instagram_events(account_id,external_id,lead_id,kind,body,media_id,occurred_at)
 VALUES(p_account,p_external,lid,p_kind,p_body,p_media,p_at)
 ON CONFLICT(account_id,kind,external_id) DO NOTHING RETURNING id INTO eid;
 RETURN eid;
END; $$;

CREATE FUNCTION public.instagram_convert(p_hash text,p_student uuid)
RETURNS boolean LANGUAGE plpgsql SET search_path='' AS $$
DECLARE lid uuid;
BEGIN
 IF NOT EXISTS(SELECT 1 FROM public.users WHERE id=p_student AND role='student') THEN RETURN false; END IF;
 SELECT lead_id INTO lid FROM public.instagram_conversion_links WHERE token_hash=p_hash AND used_at IS NULL AND expires_at>now() FOR UPDATE;
 IF lid IS NULL THEN RETURN false; END IF;
 INSERT INTO public.instagram_conversions(lead_id,student_id) VALUES(lid,p_student) ON CONFLICT DO NOTHING;
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE public.instagram_conversion_links SET used_at=now() WHERE token_hash=p_hash;
 UPDATE public.instagram_leads SET status='converted' WHERE id=lid;
 RETURN true;
END; $$;
REVOKE ALL ON FUNCTION public.instagram_ingest(text,text,text,text,text,text,text,timestamptz),public.instagram_convert(text,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.instagram_ingest(text,text,text,text,text,text,text,timestamptz),public.instagram_convert(text,uuid) TO service_role;
COMMIT;
