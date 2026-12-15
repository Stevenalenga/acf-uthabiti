ALTER TABLE `abstract_submission_tbl`
  ADD COLUMN `duration` VARCHAR(191) NULL,
  ADD COLUMN `preferred_timing` VARCHAR(191) NULL,
  ADD COLUMN `language` VARCHAR(191) NULL,
  ADD COLUMN `co_organisers` TEXT NULL,
  ADD COLUMN `session_design` TEXT NULL,
  ADD COLUMN `expected_outcomes` TEXT NULL,
  ADD COLUMN `authors_json` TEXT NULL,
  ADD COLUMN `target_audience` TEXT NULL,
  ADD COLUMN `learning_objectives` TEXT NULL,
  ADD COLUMN `materials` TEXT NULL,
  ADD COLUMN `focus_areas` VARCHAR(500) NULL,
  ADD COLUMN `fee_confirmed` BOOLEAN NOT NULL DEFAULT false;
