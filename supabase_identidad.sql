-- ═══════════════════════════════════════════════════════════════════
-- Identidad gráfica (fases 2 y 5): columnas opcionales y una vista.
-- Solo AÑADE: no borra ni cambia nada de lo que ya existe.
-- La web funciona igual sin esto: lo que depende de estas columnas simplemente no se muestra.
-- Ejecutar en Supabase → SQL Editor. Para deshacerlo, ver el bloque «MARCHA ATRÁS» al final.
-- ═══════════════════════════════════════════════════════════════════

-- Fase 2 · análisis: grado en la ventana de Overton (1 Impensable … 6 Política) y cronología
-- cronologia: [{"fecha":"Diciembre de 1962","texto":"Italia nacionaliza la electricidad"}, …]
ALTER TABLE articles ADD COLUMN IF NOT EXISTS overton smallint CHECK (overton BETWEEN 1 AND 6);
ALTER TABLE articles ADD COLUMN IF NOT EXISTS cronologia jsonb CHECK (cronologia IS NULL OR jsonb_typeof(cronologia) = 'array');

-- Fase 5 · foro: qué hace cada respuesta y si quien escribe ha cambiado de opinión
ALTER TABLE forum_replies ADD COLUMN IF NOT EXISTS tipo text
  CHECK (tipo IN ('conforme','disiente','matiza','pregunta','fuente','dato'));
ALTER TABLE forum_replies ADD COLUMN IF NOT EXISTS cambio_opinion boolean NOT NULL DEFAULT false;

-- Insignias que solo pone la administración (Firma invitada, Presidencia)
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS insignia_manual text
  CHECK (insignia_manual IN ('firma-invitada','presidencia'));

-- Nadie puede ponerse una insignia a sí mismo: solo un administrador la cambia
CREATE OR REPLACE FUNCTION profiles_insignia_guard() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.insignia_manual IS NOT NULL AND NOT is_admin() THEN NEW.insignia_manual := NULL; END IF;
  ELSIF NEW.insignia_manual IS DISTINCT FROM OLD.insignia_manual AND NOT is_admin() THEN
    NEW.insignia_manual := OLD.insignia_manual;
  END IF;
  RETURN NEW;
END $$;
DROP TRIGGER IF EXISTS profiles_insignia_guard ON profiles;
CREATE TRIGGER profiles_insignia_guard BEFORE INSERT OR UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION profiles_insignia_guard();

-- Rangos del foro: mensajes visibles de cada miembro (hilos + respuestas) y su insignia manual.
-- security_invoker: la vista respeta las mismas reglas de lectura que las tablas (no cuenta lo oculto).
CREATE OR REPLACE VIEW foro_rangos WITH (security_invoker = true) AS
SELECT p.id AS author_id,
       (SELECT count(*) FROM forum_threads t WHERE t.author_id = p.id AND NOT t.hidden)
     + (SELECT count(*) FROM forum_replies r WHERE r.author_id = p.id AND NOT r.hidden) AS mensajes,
       p.insignia_manual
FROM profiles p;
GRANT SELECT ON foro_rangos TO anon, authenticated;

-- Para dar la insignia de Presidencia a tu perfil (cambia el alias por el tuyo):
-- UPDATE profiles SET insignia_manual = 'presidencia' WHERE alias = 'TU_ALIAS';

-- ═══════════════════════════════════════════════════════════════════
-- MARCHA ATRÁS (solo si hiciera falta; borra las columnas y lo que se haya guardado en ellas)
-- DROP VIEW IF EXISTS foro_rangos;
-- DROP TRIGGER IF EXISTS profiles_insignia_guard ON profiles;
-- DROP FUNCTION IF EXISTS profiles_insignia_guard();
-- ALTER TABLE profiles DROP COLUMN IF EXISTS insignia_manual;
-- ALTER TABLE forum_replies DROP COLUMN IF EXISTS cambio_opinion;
-- ALTER TABLE forum_replies DROP COLUMN IF EXISTS tipo;
-- ALTER TABLE articles DROP COLUMN IF EXISTS cronologia;
-- ALTER TABLE articles DROP COLUMN IF EXISTS overton;
-- ═══════════════════════════════════════════════════════════════════
