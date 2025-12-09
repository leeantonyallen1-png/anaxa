ALTER TABLE `projects` MODIFY COLUMN `status` enum('planning','approved','awarded','construction','operational') NOT NULL;--> statement-breakpoint
ALTER TABLE `projects` ADD `winningContractor` varchar(255);--> statement-breakpoint
ALTER TABLE `projects` ADD `contractorContact` varchar(255);--> statement-breakpoint
ALTER TABLE `projects` ADD `contractorEmail` varchar(320);--> statement-breakpoint
ALTER TABLE `projects` ADD `awardDate` timestamp;