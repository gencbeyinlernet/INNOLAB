-- INNOLAB sunucu şeması. Yetki kararı istemcide değil, burada satır düzeyi güvenlik (RLS) ile verilir.
-- Rolü yalnızca aynı okulun yöneticisi değiştirebilir. anon rolü hiçbir tabloyu okuyamaz.
create schema if not exists ozel;
revoke all on schema ozel from public;

create type public.rol as enum ('ogrenci', 'ogretmen', 'yonetici');

create table public.okullar (id uuid primary key default gen_random_uuid(), ad text not null check (length(ad) between 1 and 120));

create table public.profiller (
  id uuid primary key references auth.users(id) on delete cascade,
  okul_id uuid not null references public.okullar(id),
  ad text not null check (length(ad) between 1 and 80),
  rol public.rol not null default 'ogrenci',
  olusturma timestamptz not null default now()
);
create table public.siniflar (
  id uuid primary key default gen_random_uuid(),
  okul_id uuid not null references public.okullar(id),
  ogretmen_id uuid not null references public.profiller(id),
  ad text not null check (length(ad) between 1 and 30),
  duzey smallint not null check (duzey between 5 and 12)
);
create table public.sinif_uyeleri (
  sinif_id uuid not null references public.siniflar(id) on delete cascade,
  ogrenci_id uuid not null references public.profiller(id) on delete cascade,
  primary key (sinif_id, ogrenci_id)
);
create table public.gorevler (
  id uuid primary key default gen_random_uuid(),
  sinif_id uuid not null references public.siniflar(id) on delete cascade,
  modul_id text not null, senaryo_id text, baslik text not null, yonerge text not null default '',
  son_tarih date not null, en_az_puan smallint not null default 70 check (en_az_puan between 0 and 100)
);
create table public.denemeler (
  id uuid primary key default gen_random_uuid(),
  ogrenci_id uuid not null references public.profiller(id) on delete cascade,
  modul_id text not null, modul_surum text not null,
  gorev_id uuid references public.gorevler(id) on delete set null,
  bitis timestamptz not null default now(),
  sure_s integer not null check (sure_s between 0 and 86400),
  -- Puanı istemci hesaplar. Notla kullanılacaksa kayit alanından sunucuda yeniden hesaplanmalı.
  puan smallint not null check (puan between 0 and 100),
  sans_indeksi smallint not null check (sans_indeksi between 0 and 100),
  karar text not null check (karar in ('dogrulanmis', 'tekrar_gerekli', 'sans_suphesi', 'basarisiz')),
  -- StudentAttemptLog (schemas/ai-lab.schema.json), en çok 1 MB
  kayit jsonb not null check (jsonb_typeof(kayit) = 'object' and pg_column_size(kayit) < 1048576)
);
create table public.denetim (
  id bigint generated always as identity primary key,
  okul_id uuid, t timestamptz not null default now(), kim uuid, tablo text not null, islem text not null, kayit_id text
);
create index on public.profiller (okul_id);
create index on public.siniflar (ogretmen_id);
create index on public.siniflar (okul_id);
create index on public.sinif_uyeleri (ogrenci_id);
create index on public.gorevler (sinif_id);
create index on public.denemeler (ogrenci_id, modul_id, bitis desc);
create index on public.denetim (okul_id, t desc);

-- Yardımcılar: RLS özyinelemesini önlemek için security definer, dışarıya kapalı şemada.
create function ozel.rolum() returns public.rol language sql stable security definer set search_path = '' as
  $$ select rol from public.profiller where id = auth.uid() $$;
create function ozel.okulum() returns uuid language sql stable security definer set search_path = '' as
  $$ select okul_id from public.profiller where id = auth.uid() $$;
create function ozel.sinif_benim(s uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.siniflar where id = s and ogretmen_id = auth.uid()) and ozel.rolum() = 'ogretmen' $$;
create function ozel.sinif_uyesiyim(s uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.sinif_uyeleri where sinif_id = s and ogrenci_id = auth.uid()) $$;
create function ozel.ogrencim(o uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select ozel.rolum() = 'ogretmen' and exists (select 1 from public.sinif_uyeleri u join public.siniflar s on s.id = u.sinif_id where u.ogrenci_id = o and s.ogretmen_id = auth.uid()) $$;
create function ozel.kisi(o uuid, r public.rol) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.profiller where id = o and rol = r and okul_id = ozel.okulum()) $$;
create function ozel.sinif_okulumda(s uuid) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.siniflar where id = s and okul_id = ozel.okulum()) $$;
create function ozel.gorev_bana(g uuid, m text) returns boolean language sql stable security definer set search_path = '' as
  $$ select exists (select 1 from public.gorevler x join public.sinif_uyeleri u on u.sinif_id = x.sinif_id where x.id = g and x.modul_id = m and u.ogrenci_id = auth.uid()) $$;
revoke all on all functions in schema ozel from public;
grant usage on schema ozel to authenticated;
grant execute on all functions in schema ozel to authenticated;

alter table public.okullar enable row level security;
alter table public.profiller enable row level security;
alter table public.siniflar enable row level security;
alter table public.sinif_uyeleri enable row level security;
alter table public.gorevler enable row level security;
alter table public.denemeler enable row level security;
alter table public.denetim enable row level security;

revoke all on public.okullar, public.profiller, public.siniflar, public.sinif_uyeleri, public.gorevler, public.denemeler, public.denetim from anon, authenticated;
grant select on public.okullar, public.profiller, public.denetim to authenticated;
grant update (ad, rol) on public.profiller to authenticated;
grant select, insert, update, delete on public.siniflar, public.gorevler to authenticated;
grant select, insert, delete on public.sinif_uyeleri to authenticated;
grant select, insert, delete on public.denemeler to authenticated;

create policy okul_oku on public.okullar for select to authenticated using (id = ozel.okulum());

create policy profil_oku on public.profiller for select to authenticated using (id = auth.uid() or ozel.ogrencim(id) or (ozel.rolum() = 'yonetici' and okul_id = ozel.okulum()));
create policy profil_yonet on public.profiller for update to authenticated using (ozel.rolum() = 'yonetici' and okul_id = ozel.okulum()) with check (okul_id = ozel.okulum());

create policy sinif_oku on public.siniflar for select to authenticated using (ozel.sinif_benim(id) or ozel.sinif_uyesiyim(id) or (ozel.rolum() = 'yonetici' and okul_id = ozel.okulum()));
create policy sinif_ogretmen on public.siniflar for all to authenticated using (ozel.rolum() = 'ogretmen' and ogretmen_id = auth.uid()) with check (ozel.rolum() = 'ogretmen' and ogretmen_id = auth.uid() and okul_id = ozel.okulum());
create policy sinif_yonetici on public.siniflar for all to authenticated using (ozel.rolum() = 'yonetici' and okul_id = ozel.okulum()) with check (ozel.rolum() = 'yonetici' and okul_id = ozel.okulum() and ozel.kisi(ogretmen_id, 'ogretmen'));

-- Öğretmen başka öğretmenin öğrencisini kendi sınıfına çekip kayıtlarını göremesin diye üyeliği yalnızca yönetici yazar.
create policy uye_oku on public.sinif_uyeleri for select to authenticated using (ogrenci_id = auth.uid() or ozel.sinif_benim(sinif_id) or (ozel.rolum() = 'yonetici' and ozel.sinif_okulumda(sinif_id)));
create policy uye_ekle on public.sinif_uyeleri for insert to authenticated with check (ozel.rolum() = 'yonetici' and ozel.sinif_okulumda(sinif_id) and ozel.kisi(ogrenci_id, 'ogrenci'));
create policy uye_sil on public.sinif_uyeleri for delete to authenticated using (ozel.sinif_benim(sinif_id) or (ozel.rolum() = 'yonetici' and ozel.sinif_okulumda(sinif_id)));

create policy gorev_oku on public.gorevler for select to authenticated using (ozel.sinif_benim(sinif_id) or ozel.sinif_uyesiyim(sinif_id) or (ozel.rolum() = 'yonetici' and ozel.sinif_okulumda(sinif_id)));
create policy gorev_yaz on public.gorevler for all to authenticated using (ozel.sinif_benim(sinif_id)) with check (ozel.sinif_benim(sinif_id));

-- Deneme kaydı değiştirilemez: update yetkisi hiç kimsede yok.
create policy deneme_oku on public.denemeler for select to authenticated using (ogrenci_id = auth.uid() or ozel.ogrencim(ogrenci_id) or (ozel.rolum() = 'yonetici' and ozel.kisi(ogrenci_id, 'ogrenci')));
create policy deneme_ekle on public.denemeler for insert to authenticated with check (ogrenci_id = auth.uid() and ozel.rolum() = 'ogrenci' and (gorev_id is null or ozel.gorev_bana(gorev_id, modul_id)));
create policy deneme_sil on public.denemeler for delete to authenticated using (ozel.rolum() = 'yonetici' and ozel.kisi(ogrenci_id, 'ogrenci'));

create policy denetim_oku on public.denetim for select to authenticated using (ozel.rolum() = 'yonetici' and okul_id = ozel.okulum());

create function ozel.denetle() returns trigger language plpgsql security definer set search_path = '' as $$
declare j jsonb := to_jsonb(coalesce(new, old));
begin
  insert into public.denetim (okul_id, kim, tablo, islem, kayit_id)
  values (coalesce((j ->> 'okul_id')::uuid, ozel.okulum()), auth.uid(), tg_table_name, tg_op, coalesce(j ->> 'id', j ->> 'ogrenci_id'));
  return null;
end $$;
revoke all on function ozel.denetle() from public;
create trigger d after update or delete on public.profiller for each row execute function ozel.denetle();
create trigger d after insert or update or delete on public.siniflar for each row execute function ozel.denetle();
create trigger d after insert or delete on public.sinif_uyeleri for each row execute function ozel.denetle();
create trigger d after insert or update or delete on public.gorevler for each row execute function ozel.denetle();
create trigger d after delete on public.denemeler for each row execute function ozel.denetle();
