CREATE TABLE `projectHistory` (
	`id` int AUTO_INCREMENT NOT NULL,
	`projectId` int NOT NULL,
	`changeType` enum('created','status_change','score_change','phase_change','updated') NOT NULL,
	`oldValue` text,
	`newValue` text,
	`description` text,
	`changedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `projectHistory_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `projects` ADD `archived` enum('active','archived') DEFAULT 'active' NOT NULL;