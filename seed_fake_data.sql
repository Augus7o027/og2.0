-- SEED FAKE DATA FOR SUPERVISOR REVIEW
-- Run this in Supabase SQL Editor

DO $$
DECLARE
    v_company_id UUID;
    v_driver1_id UUID := uuid_generate_v4();
    v_driver2_id UUID := uuid_generate_v4();
    v_trip_id UUID;
BEGIN
    -- 1. Get Support Admin's Company
    SELECT company_id INTO v_company_id FROM public.profiles WHERE role = 'super_admin' LIMIT 1;

    IF v_company_id IS NULL THEN
        RAISE NOTICE 'No Super Admin found. Please ensure you logged in as Super Admin first.';
        RETURN;
    END IF;

    -- 2. Insert Fake Users into Auth (Required due to FK)
    -- Note: Passwords are fake and won't work for login, which is fine for this test.
    INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, aud, role, raw_app_meta_data, raw_user_meta_data, created_at, updated_at)
    VALUES 
    (v_driver1_id, '00000000-0000-0000-0000-000000000000', 'joao.silva@fake.com', '$2a$10$fakehashfakehashfakehashfakehashfakehashfakehashfake', now(), 'authenticated', 'authenticated', '{"provider":"email","providers":["email"]}', '{"full_name":"João da Silva"}', now(), now()),
    (v_driver2_id, '00000000-0000-0000-0000-000000000000', 'maria.oliveira@fake.com', '$2a$10$fakehashfakehashfakehashfakehashfakehashfakehashfake', now(), 'authenticated', 'authenticated', '{"provider":"email","providers":["email"]}', '{"full_name":"Maria Oliveira"}', now(), now())
    ON CONFLICT (id) DO NOTHING;

    -- 3. Insert Profiles (Drivers)
    INSERT INTO public.profiles (id, company_id, full_name, phone, role)
    VALUES
    (v_driver1_id, v_company_id, 'João da Silva', '5511999991234', 'driver'),
    (v_driver2_id, v_company_id, 'Maria Oliveira', '5511999995678', 'driver')
    ON CONFLICT (id) DO NOTHING;

    -- 4. Insert Fake Trips
    INSERT INTO public.trips (company_id, driver_id, origin, destination, status, trip_number)
    VALUES
    (v_company_id, v_driver1_id, 'São Paulo - SP', 'Rio de Janeiro - RJ', 'completed', 101),
    (v_company_id, v_driver1_id, 'Rio de Janeiro - RJ', 'Belo Horizonte - MG', 'active', 102),
    (v_company_id, v_driver2_id, 'Curitiba - PR', 'Florianópolis - SC', 'completed', 201)
    RETURNING id INTO v_trip_id;

    -- 5. Insert Fake Transactions (Fuel & Expenses)
    INSERT INTO public.transactions (company_id, driver_id, trip_id, type, category, description, amount, date, status)
    VALUES
    -- João's Data
    (v_company_id, v_driver1_id, NULL, 'expense', 'fuel', 'Abastecimento Diesel S10', 1250.00, CURRENT_DATE - 2, 'completed'),
    (v_company_id, v_driver1_id, NULL, 'expense', 'food', 'Almoço Graal', 45.00, CURRENT_DATE - 1, 'completed'),
    (v_company_id, v_driver1_id, NULL, 'expense', 'fuel', 'Abastecimento Arla 32', 120.00, CURRENT_DATE, 'pending'),
    
    -- Maria's Data
    (v_company_id, v_driver2_id, NULL, 'expense', 'fuel', 'Abastecimento Completo', 1800.00, CURRENT_DATE - 5, 'completed'),
    (v_company_id, v_driver2_id, NULL, 'expense', 'maintenance', 'Troca de Óleo', 450.00, CURRENT_DATE - 3, 'completed');

    RAISE NOTICE 'Fake data created successfully for Company ID: %', v_company_id;

END $$;
