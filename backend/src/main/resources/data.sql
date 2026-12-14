-- 32 testkjøpere, køplass 1-32

INSERT INTO buyer (bankid_subject, first_name, last_name, queue_position, role) VALUES
('test-buyer-1',  'Kari',      'Nordmann',  1,  'BUYER'),
('test-buyer-2',  'Ola',       'Hansen',    2,  'BUYER'),
('test-buyer-3',  'Ingrid',    'Johansen',  3,  'BUYER'),
('test-buyer-4',  'Lars',      'Olsen',     4,  'BUYER'),
('test-buyer-5',  'Sofie',     'Larsen',    5,  'BUYER'),
('test-buyer-6',  'Jonas',     'Andersen',  6,  'BUYER'),
('test-buyer-7',  'Emma',      'Pedersen',  7,  'BUYER'),
('test-buyer-8',  'Henrik',    'Nilsen',    8,  'BUYER'),('test-buyer-8',  'Henrik',    'Nilsen',    8,  'BUYER'),
('test-buyer-9',  'Nora',      'Kristiansen', 9, 'BUYER'),
('test-buyer-10', 'Magnus',    'Jensen',    10, 'BUYER'),
('test-buyer-11', 'Ida',       'Karlsen',   11, 'BUYER'),
('test-buyer-12', 'Mathias',   'Johnsen',   12, 'BUYER'),
('test-buyer-13', 'Thea',      'Pettersen', 13, 'BUYER'),
('test-buyer-14', 'Elias',     'Eriksen',   14, 'BUYER'),
('test-buyer-15', 'Maja',      'Berg',      15, 'BUYER'),
('test-buyer-16', 'Sander',    'Haugen',    16, 'BUYER'),
('test-buyer-17', 'Sara',      'Hagen',     17, 'BUYER'),
('test-buyer-18', 'Kristian',  'Johannessen', 18, 'BUYER'),
('test-buyer-19', 'Julie',     'Andreassen', 19, 'BUYER'),
('test-buyer-20', 'Adrian',    'Jacobsen',  20, 'BUYER'),
('test-buyer-21', 'Hanna',     'Dahl',      21, 'BUYER'),
('test-buyer-22', 'Emil',      'Jørgensen', 22, 'BUYER'),
('test-buyer-23', 'Ella',      'Halvorsen', 23, 'BUYER'),
('test-buyer-24', 'Martin',    'Henriksen', 24, 'BUYER'),
('test-buyer-25', 'Live',      'Lund',      25, 'BUYER'),
('test-buyer-26', 'Tobias',    'Sørensen',  26, 'BUYER'),
('test-buyer-27', 'Vilde',     'Jakobsen',  27, 'BUYER'),
('test-buyer-28', 'Aksel',     'Moen',      28, 'BUYER'),
('test-buyer-29', 'Selma',     'Gundersen', 29, 'BUYER'),
('test-buyer-30', 'Johannes',  'Iversen',   30, 'BUYER'),
('test-buyer-31', 'Frida',     'Strand',    31, 'BUYER'),
('test-buyer-32', 'Oskar',     'Solberg',   32, 'BUYER')
ON CONFLICT DO NOTHING;

INSERT INTO project (name, address, county, municipality, selection_deadline)
SELECT 'Lindeløkka', 'Lindeveien 12, 0480 Oslo', 'Oslo', 'Oslo', TIMESTAMP '2026-12-31 23:59:00'
    WHERE NOT EXISTS (SELECT 1 FROM project WHERE name = 'Lindeløkka');

-- 18 leiligheter: A = vest/kveldssol, B = sør/hele dagen, C = øst/morgensol, D = hjørne/hele dagen (3 soverom)
INSERT INTO apartment (project_id, unit_number, price, market_price, size_sqm, rooms, floor, sun, view, status)
SELECT p.project_id, v.unit_number, v.price, v.market_price, v.size_sqm, v.rooms, v.floor, v.sun, v.view, 'AVAILABLE'
FROM project p
         CROSS JOIN (VALUES
                         ('101', 5300000, 6200000, 52, 2, 1, 'EVENING', 'Bakgård'),
                         ('102', 7060000, 8260000, 68, 3, 1, 'ALL_DAY', 'Bakgård'),
                         ('103', 7250000, 8480000, 74, 3, 1, 'MORNING', 'Bakgård'),
                         ('104', 8690000, 10170000, 85, 4, 1, 'ALL_DAY', 'Bakgård'),
                         ('201', 5520000, 6460000, 52, 2, 2, 'EVENING', 'Hage'),
                         ('202', 7350000, 8600000, 68, 3, 2, 'ALL_DAY', 'Hage'),
                         ('203', 7550000, 8830000, 74, 3, 2, 'MORNING', 'Hage'),
                         ('204', 8990000, 10520000, 85, 4, 2, 'ALL_DAY', 'Hage'),
                         ('301', 5730000, 6700000, 52, 2, 3, 'EVENING', 'Park'),
                         ('302', 7640000, 8940000, 68, 3, 3, 'ALL_DAY', 'Park'),
                         ('303', 7840000, 9170000, 74, 3, 3, 'MORNING', 'Park'),
                         ('304', 9290000, 10870000, 85, 4, 3, 'ALL_DAY', 'Park'),
                         ('401', 5950000, 6960000, 52, 2, 4, 'EVENING', 'Park og by'),
                         ('402', 7930000, 9280000, 68, 3, 4, 'ALL_DAY', 'Park og by'),
                         ('403', 8140000, 9520000, 74, 3, 4, 'MORNING', 'Park og by'),
                         ('404', 9590000, 11220000, 85, 4, 4, 'ALL_DAY', 'Park og by'),
                         ('501', 6170000, 7220000, 52, 2, 5, 'EVENING', 'Utsikt over byen'),
                         ('502', 8220000, 9620000, 68, 3, 5, 'ALL_DAY', 'Utsikt over byen'),
                         ('503', 8440000, 9870000, 74, 3, 5, 'MORNING', 'Utsikt over byen'),
                         ('504', 9890000, 11570000, 85, 4, 5, 'ALL_DAY', 'Utsikt over byen')
) AS v(unit_number, price, market_price, size_sqm, rooms, floor, sun, view)
WHERE p.name = 'Lindeløkka'
    ON CONFLICT (project_id, unit_number) DO NOTHING;