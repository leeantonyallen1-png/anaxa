CREATE TABLE `scrapedTenders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sourceId` int NOT NULL,
	`externalId` varchar(255) NOT NULL,
	`title` varchar(500) NOT NULL,
	`description` text,
	`agency` varchar(255),
	`category` varchar(255),
	`estimatedValue` int,
	`closeDate` timestamp,
	`publishDate` timestamp,
	`status` enum('open','awarded','closed','cancelled') NOT NULL,
	`winningContractor` varchar(255),
	`contractorContact` varchar(255),
	`contractorEmail` varchar(320),
	`awardDate` timestamp,
	`sourceUrl` varchar(500) NOT NULL,
	`rawData` text,
	`processed` enum('no','yes') NOT NULL DEFAULT 'no',
	`projectId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `scrapedTenders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `scrapingLogs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sourceId` int NOT NULL,
	`status` enum('success','partial','failed') NOT NULL,
	`tendersFound` int NOT NULL DEFAULT 0,
	`tendersNew` int NOT NULL DEFAULT 0,
	`tendersUpdated` int NOT NULL DEFAULT 0,
	`errors` text,
	`duration` int,
	`startedAt` timestamp NOT NULL,
	`completedAt` timestamp,
	CONSTRAINT `scrapingLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `tenderSources` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`url` varchar(500) NOT NULL,
	`sourceType` enum('government','industry','commercial') NOT NULL,
	`status` enum('active','inactive','error') NOT NULL DEFAULT 'active',
	`lastScraped` timestamp,
	`lastError` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `tenderSources_id` PRIMARY KEY(`id`)
);
