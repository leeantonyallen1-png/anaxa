ALTER TABLE `projects` ADD `aiScore` enum('hot','warm') NOT NULL;--> statement-breakpoint
ALTER TABLE `projects` ADD `sourceUrl` varchar(500);--> statement-breakpoint
ALTER TABLE `subscriptions` ADD `leadViewsThisMonth` int DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `subscriptions` ADD `lastLeadViewReset` timestamp DEFAULT (now()) NOT NULL;