-- CreateTable
CREATE TABLE `mailing_list_contact_tbl` (
    `contact_id` BIGINT NOT NULL AUTO_INCREMENT,
    `list_name` VARCHAR(191) NOT NULL DEFAULT 'acf-communications',
    `email` VARCHAR(191) NOT NULL,
    `name` VARCHAR(191) NULL,
    `source` VARCHAR(191) NOT NULL,
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `mailing_list_contact_tbl_list_name_email_key`(`list_name`, `email`),
    INDEX `mailing_list_contact_tbl_email_idx`(`email`),
    INDEX `mailing_list_contact_tbl_list_name_idx`(`list_name`),
    INDEX `mailing_list_contact_tbl_source_idx`(`source`),
    INDEX `mailing_list_contact_tbl_is_active_idx`(`is_active`),
    PRIMARY KEY (`contact_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
