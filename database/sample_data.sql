USE traveloop;

-- SAMPLE USER

INSERT INTO users(name, email, password)
VALUES(
    'Naveen',
    'naveen@gmail.com',
    '123456'
);

-- SAMPLE TRIP

INSERT INTO trips(
    user_id,
    trip_name,
    start_date,
    end_date,
    description
)
VALUES(
    1,
    'South India Tour',
    '2026-06-10',
    '2026-06-20',
    'Family Vacation'
);

-- SAMPLE DESTINATION

INSERT INTO destinations(
    trip_id,
    city_name,
    country,
    arrival_date,
    departure_date,
    order_number
)
VALUES(
    1,
    'Chennai',
    'India',
    '2026-06-10',
    '2026-06-12',
    1
);

-- SAMPLE ACTIVITY

INSERT INTO activities(
    destination_id,
    activity_name,
    category,
    cost,
    duration,
    activity_date
)
VALUES(
    1,
    'Marina Beach Visit',
    'Sightseeing',
    500,
    '2 Hours',
    '2026-06-11'
);