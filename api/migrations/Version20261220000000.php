<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261220000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create home_services table and seed the home accordion service cards.';
    }

    public function up(Schema $schema): void
    {
        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');

        $this->addSql('CREATE TABLE home_services (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT,
            title VARCHAR(120) NOT NULL,
            description VARCHAR(500) NOT NULL,
            image VARCHAR(255) NOT NULL DEFAULT "",
            image_alt VARCHAR(255) NOT NULL DEFAULT "",
            link_url VARCHAR(255) NOT NULL DEFAULT "/services",
            sort_order INT NOT NULL DEFAULT 0,
            is_active TINYINT(1) NOT NULL DEFAULT 1,
            created_at DATETIME NOT NULL,
            updated_at DATETIME NOT NULL,
            PRIMARY KEY (id),
            INDEX idx_home_services_sort (sort_order),
            INDEX idx_home_services_active (is_active)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci ENGINE = InnoDB');

        $services = [
            ['Web Development', 'Modern, responsive websites using latest technologies.', '/image/services/serviceWebDevelopment.webp', 'Laptop displaying code in a modern workspace', '/services/web-development', 10],
            ['Mobile App Development', 'iOS & Android apps tailored to your business needs.', '/image/services/serviceMobileAppDevelopment.webp', 'Smartphone displaying a mobile app beside design sketches', '/services/mobile-app-development', 20],
            ['AI Agents & Automation', 'AI voice agents, chatbots and workflow automation.', '/image/services/serviceAiAgentsAutomation.webp', 'Glowing AI neural network orb above a laptop', '/services/ai-agents-automation', 30],
            ['Chatbot Development', 'Smart chatbots for websites, WhatsApp and business platforms.', '/image/services/serviceChatbotDevelopment.webp', 'Smartphone showing a chatbot conversation on a desk', '/services/chatbot-development', 40],
            ['SaaS & Product Development', 'Scalable SaaS products built for multiple tenants.', '/image/services/serviceSaasProductDevelopment.webp', 'Laptop displaying a SaaS analytics dashboard', '/services/saas-development', 50],
            ['UI/UX Design', 'Clean, modern designs built to convert.', '/image/services/serviceUiUxDesign.webp', 'Designer wireframes, tablet mockup and blue color swatches', '/services/ui-ux-design', 60],
            ['Cloud & DevOps', 'Deployment, server setup, CI/CD and maintenance.', '/image/services/serviceCloudDevops.webp', 'Server room with blue-lit racks and cabling', '/services/cloud-devops', 70],
            ['Digital Marketing', 'SEO, content strategy and social media marketing.', '/image/services/serviceDigitalMarketing.webp', 'Laptop with marketing analytics charts beside a planning notebook', '/services/digital-marketing', 80],
        ];

        foreach ($services as [$title, $description, $image, $imageAlt, $link, $sortOrder]) {
            $this->addSql(
                'INSERT INTO home_services (title, description, image, image_alt, link_url, sort_order, is_active, created_at, updated_at)
                 VALUES (?, ?, ?, ?, ?, ?, 1, ?, ?)',
                [$title, $description, $image, $imageAlt, $link, $sortOrder, $now, $now],
            );
        }
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException(
            'Home services may have been edited by administrators; rolling this migration back would risk data loss.',
        );
    }

}
