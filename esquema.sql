CREATE TABLE `guests` (
	`owner` text NOT NULL,
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`seats` integer NOT NULL,
	`plural` integer NOT NULL,
	`count` integer,
	`pass` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `guests_pass_unique` ON `guests` (`pass`);