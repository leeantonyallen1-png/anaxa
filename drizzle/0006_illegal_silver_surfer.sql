CREATE TABLE `projectContacts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`title` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`linkedinUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `projectContacts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `projects` DROP COLUMN `contactName`;--> statement-breakpoint
ALTER TABLE `projects` DROP COLUMN `contactEmail`;--> statement-breakpoint
ALTER TABLE `projects` DROP COLUMN `contactPhone`;