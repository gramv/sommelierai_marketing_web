CREATE TABLE `contactSubmissions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`storeName` varchar(255),
	`phone` varchar(50),
	`message` text NOT NULL,
	`subject` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `contactSubmissions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `demoRequests` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`email` varchar(320) NOT NULL,
	`storeName` varchar(255) NOT NULL,
	`phone` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `demoRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `newsletterSignups` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `newsletterSignups_id` PRIMARY KEY(`id`),
	CONSTRAINT `newsletterSignups_email_unique` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `storeSignups` (
	`id` int AUTO_INCREMENT NOT NULL,
	`email` varchar(320) NOT NULL,
	`fullName` varchar(255) NOT NULL,
	`phone` varchar(50),
	`storeName` varchar(255) NOT NULL,
	`storeAddress` text NOT NULL,
	`city` varchar(100) NOT NULL,
	`state` varchar(100) NOT NULL,
	`zip` varchar(20) NOT NULL,
	`storeType` enum('independent','chain','other') NOT NULL,
	`numberOfLocations` varchar(20) NOT NULL,
	`selectedPlan` enum('starter','professional','enterprise') NOT NULL,
	`billingCycle` enum('monthly','annual') NOT NULL,
	`stripeCustomerId` varchar(255),
	`stripeSubscriptionId` varchar(255),
	`paymentStatus` enum('pending','completed','failed') NOT NULL DEFAULT 'pending',
	`isTrialActive` boolean NOT NULL DEFAULT true,
	`trialEndsAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `storeSignups_id` PRIMARY KEY(`id`),
	CONSTRAINT `storeSignups_email_unique` UNIQUE(`email`)
);
