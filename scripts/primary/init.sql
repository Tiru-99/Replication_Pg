-- Create replication user
CREATE USER repuser WITH REPLICATION ENCRYPTED PASSWORD 'replica_password';

-- Create replication slot
SELECT pg_create_physical_replication_slot('replica_slot');