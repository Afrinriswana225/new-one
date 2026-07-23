-- ============================================================
-- SEED DATA — Afrin Riswana M's Portfolio
-- Run AFTER schema.sql in the Supabase SQL Editor
-- ============================================================

-- ----------------------
-- PROFILE
-- ----------------------
insert into public.profile (name, role, titles, bio, resume_url, email, location)
values (
  'Afrin Riswana M',
  'Frontend Developer',
  array[
    'Frontend Developer',
    'UI/UX Designer',
    'Web Developer',
    'Software Developer'
  ],
  'I am a B.Sc. Computer Science graduate with knowledge of HTML5, CSS3, JavaScript, Python, SQL, UI/UX Design, and Web Development. I enjoy building responsive, user-friendly websites and learning modern technologies. I am passionate about creating clean, attractive interfaces and solving real-world problems through software development. I am currently looking for opportunities as a Frontend Developer, Web Developer, or Software Developer.',
  '/resume.pdf',
  'afrinriswana225@gmail.com',
  'Chennai, Tamil Nadu, India'
);

-- ----------------------
-- STATS
-- ----------------------
insert into public.stats (label, value, suffix, sort_order) values
  ('Project Completed', 1, '+', 1),
  ('Internship',        1, '',  2),
  ('Technologies',      8, '+', 3),
  ('Certifications',    3, '+', 4);

-- ----------------------
-- SOCIALS
-- ----------------------
insert into public.socials (name, url, icon, sort_order) values
  ('GitHub',   'https://github.com/Afrinriswana225',   'github',   1),
  ('LinkedIn', 'https://www.linkedin.com/in/afrin-riswana', 'linkedin', 2);
 
-- ----------------------
-- SKILL GROUPS + SKILLS
-- ----------------------

-- Frontend group
with sg as (
  insert into public.skill_groups (group_name, sort_order) values ('Frontend', 1) returning id
)
insert into public.skills (skill_group_id, name, level, sort_order)
select sg.id, skill.name, skill.level, skill.ord from sg,
  (values
    ('HTML5',                 90, 1),
    ('CSS3',                  90, 2),
    ('JavaScript',            75, 3),
    ('Responsive Web Design', 85, 4)
  ) as skill(name, level, ord);

-- Programming group
with sg as (
  insert into public.skill_groups (group_name, sort_order) values ('Programming', 2) returning id
)
insert into public.skills (skill_group_id, name, level, sort_order)
select sg.id, skill.name, skill.level, skill.ord from sg,
  (values
    ('Python',   80, 1),
    ('SQL',      80, 2),
    ('Firebase', 70, 3)
  ) as skill(name, level, ord);

-- Tools group
with sg as (
  insert into public.skill_groups (group_name, sort_order) values ('Tools', 3) returning id
)
insert into public.skills (skill_group_id, name, level, sort_order)
select sg.id, skill.name, skill.level, skill.ord from sg,
  (values
    ('Figma',   90, 1),
    ('Git',     65, 2),
    ('VS Code', 95, 3)
  ) as skill(name, level, ord);

-- ----------------------
-- ORBIT ICONS
-- ----------------------
insert into public.orbit_icons (label, sort_order) values
  ('HTML',     1),
  ('CSS',      2),
  ('JS',       3),
  ('Python',   4),
  ('SQL',      5),
  ('Figma',    6),
  ('Git',      7),
  ('Firebase', 8);

-- ----------------------
-- PROJECTS
-- ----------------------
insert into public.projects (slug, name, description, image_url, tags, live_url, github_url, case_study, sort_order)
values (
  'clinique-flow',
  'Clinique Flow - Clinic Management System',
  'A responsive clinic management web application developed to manage doctors, patients, appointments, and clinics.',
  null,
  array['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'UI/UX'],
  '',
  '',
  '{
    "problem": "Managing patient records and appointments manually was time-consuming and inefficient.",
    "solution": "Developed a responsive Clinic Management System with role-based authentication and Firebase Firestore for secure data management.",
    "tech": ["HTML5", "CSS3", "JavaScript", "Firebase Firestore", "Figma"],
    "result": "Created a user-friendly application that simplifies appointment scheduling and patient management."
  }'::jsonb,
  1
);

-- ----------------------
-- EXPERIENCE
-- ----------------------
insert into public.experience (date_label, role, company, description, sort_order)
values (
  'May 2025',
  'Full Stack Development Intern',
  'ApproTech Technologies',
  'Learned Full Stack Development concepts and gained practical knowledge in HTML, CSS, frontend development, backend integration, and web development fundamentals.',
  1
);
