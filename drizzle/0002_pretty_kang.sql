CREATE TABLE `surveyResponses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`question1` enum('often','sometimes','rarely','no') NOT NULL,
	`question2` enum('yes_definitely','yes','maybe','no') NOT NULL,
	`question3` enum('yes_helpful','yes_try','maybe','no') NOT NULL,
	`isWinner` boolean NOT NULL,
	`email` varchar(320),
	`phone` varchar(50),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `surveyResponses_id` PRIMARY KEY(`id`)
);
