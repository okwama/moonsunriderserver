-- Insert test rider account
INSERT INTO `Riders` (`name`, `contact`, `id_number`, `company_id`, `company`, `status`, `password`) 
VALUES ('Test Rider', '1234567890', 'ID123456', 1, 'Test Company', 1, '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- This creates a rider with:
-- Phone/ID: 1234567890
-- Password: password (bcrypt hashed)
-- Name: Test Rider
-- Status: 1 (active)
