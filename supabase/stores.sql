-- 메인 LOCATION 섹션의 지점 목록 (관리자 > 지점 관리). Supabase SQL Editor 에서 1회 실행.
CREATE TABLE IF NOT EXISTS stores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  label VARCHAR(50) NOT NULL DEFAULT '',
  name VARCHAR(100) NOT NULL UNIQUE,
  hours VARCHAR(100) NOT NULL,
  image VARCHAR(500) NOT NULL,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 서버(service_role)만 읽고 쓴다
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
GRANT ALL ON stores TO service_role;

INSERT INTO stores (label, name, hours, image, display_order) VALUES
('1호점', '아뜰랑 신사점', '10:00 ~ 21:00', '/sinsa-office.webp', 1),
('2호점', '아뜰랑 건대점', '11:00 ~ 20:00', '/ku-office.webp', 2),
('3호점', '아뜰랑 왕십리점', '11:00 ~ 20:00', '/wangsimni.webp', 3),
('4호점', '아뜰랑 더 블랙', '10:00 ~ 21:00', '/the-black-office.webp', 4)
ON CONFLICT (name) DO NOTHING;

NOTIFY pgrst, 'reload schema';
