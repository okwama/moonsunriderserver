-- Migration: Add delivery_image field to sales_orders table
ALTER TABLE `sales_orders` ADD COLUMN `delivery_image` VARCHAR(500) DEFAULT NULL COMMENT 'Path/URL of the delivery photo captured by rider' AFTER `received_by`;
CREATE INDEX `idx_sales_orders_delivery_image` ON `sales_orders` (`delivery_image`);
