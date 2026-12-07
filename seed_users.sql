-- AKUN CONTOH ECA GLOW (jalankan SETELAH schema.sql)
-- Admin   : username "admin" (email admin@ecaglow.com) / admin123
-- Pembeli : elga@gmail.com / elga123
-- Catatan: ganti password ini sebelum website dipublikasikan.

create extension if not exists pgcrypto;

do $$
declare
  v_admin uuid := gen_random_uuid();
  v_elga  uuid := gen_random_uuid();
begin
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, email_change, email_change_token_new, recovery_token)
  values
   ('00000000-0000-0000-0000-000000000000', v_admin, 'authenticated', 'authenticated', 'admin@ecaglow.com',
    crypt('admin123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}',
    '{"nama":"Admin Eca Glow"}', now(), now(), '', '', '', ''),
   ('00000000-0000-0000-0000-000000000000', v_elga, 'authenticated', 'authenticated', 'elga@gmail.com',
    crypt('elga123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}',
    '{"nama":"Elga"}', now(), now(), '', '', '', '');

  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values
   (gen_random_uuid(), v_admin, v_admin::text, jsonb_build_object('sub', v_admin::text, 'email', 'admin@ecaglow.com'), 'email', now(), now(), now()),
   (gen_random_uuid(), v_elga,  v_elga::text,  jsonb_build_object('sub', v_elga::text,  'email', 'elga@gmail.com'),   'email', now(), now(), now());

  -- profil dibuat otomatis oleh trigger; jadikan akun pertama sebagai admin
  update profiles set role = 'admin' where id = v_admin;
end $$;
