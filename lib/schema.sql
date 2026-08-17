CREATE TABLE IF NOT EXISTS availability_schedule (
    id BIGSERIAL PRIMARY KEY,

    day_of_week SMALLINT NOT NULL
        CHECK (day_of_week BETWEEN 0 AND 6),

    start_time TIME NOT NULL,
    end_time TIME NOT NULL,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE(day_of_week, start_time, end_time)
);


CREATE TABLE IF NOT EXISTS visitor_messages (
    id BIGSERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE INDEX IF NOT EXISTS idx_visitor_messages_created_at
ON visitor_messages(created_at DESC);


CREATE INDEX IF NOT EXISTS idx_availability_schedule_day
ON availability_schedule(day_of_week);


CREATE TABLE availability_settings (
    id SERIAL PRIMARY KEY,
    timezone VARCHAR(100) NOT NULL DEFAULT 'Africa/Addis_Ababa',

    monday_enabled BOOLEAN NOT NULL DEFAULT true,
    monday_start TIME,
    monday_end TIME,

    tuesday_enabled BOOLEAN NOT NULL DEFAULT true,
    tuesday_start TIME,
    tuesday_end TIME,

    wednesday_enabled BOOLEAN NOT NULL DEFAULT true,
    wednesday_start TIME,
    wednesday_end TIME,

    thursday_enabled BOOLEAN NOT NULL DEFAULT true,
    thursday_start TIME,
    thursday_end TIME,

    friday_enabled BOOLEAN NOT NULL DEFAULT true,
    friday_start TIME,
    friday_end TIME,

    saturday_enabled BOOLEAN NOT NULL DEFAULT false,
    saturday_start TIME,
    saturday_end TIME,

    sunday_enabled BOOLEAN NOT NULL DEFAULT false,
    sunday_start TIME,
    sunday_end TIME,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


INSERT INTO availability_settings (
    timezone,

    monday_enabled, monday_start, monday_end,
    tuesday_enabled, tuesday_start, tuesday_end,
    wednesday_enabled, wednesday_start, wednesday_end,
    thursday_enabled, thursday_start, thursday_end,
    friday_enabled, friday_start, friday_end
)
VALUES (
    'Africa/Addis_Ababa',

    true, '09:00', '18:00',
    true, '09:00', '18:00',
    true, '09:00', '18:00',
    true, '09:00', '18:00',
    true, '09:00', '18:00'
);

CREATE TABLE profile_settings (
    id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,
    bio TEXT,

    profile_image TEXT,

    email VARCHAR(255),
    github_url TEXT,
    telegram_url TEXT,
    website_url TEXT,

    telegram_cta TEXT NOT NULL DEFAULT 'Contact me on Telegram',

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO profile_settings (
    name,
    bio,
    profile_image,
    email,
    github_url,
    telegram_url,
    website_url,
    telegram_cta
)
VALUES (
    'Abdulaziz',
    'Full-stack developer, cyber enthusiast, and lifelong learner, sharing coding resources, projects, and insights.',
    NULL,
    NULL,
    NULL,
    NULL,
    NULL,
    'Contact me on Telegram'
);