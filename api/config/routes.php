<?php

declare(strict_types=1);

use App\Controller\Admin\AccountController;
use App\Controller\Admin\AdminOpsController;
use App\Controller\Admin\BlogController;
use App\Controller\Admin\CountryMarketController;
use App\Controller\Admin\FaqController as AdminFaqController;
use App\Controller\Admin\HomeServiceController as AdminHomeServiceController;
use App\Controller\Admin\SeoController;
use App\Controller\Admin\CaseStudyController;
use App\Controller\Admin\ContactSubmissionController;
use App\Controller\Admin\FeedbackController as AdminFeedbackController;
use App\Controller\Admin\PricingPlanController as AdminPricingPlanController;
use App\Controller\Admin\PricingSettingsController as AdminPricingSettingsController;
use App\Controller\Admin\ServiceController as AdminServiceController;
use App\Controller\Admin\SiteSettingController as AdminSiteSettingController;
use App\Controller\Admin\TestimonialController as AdminTestimonialController;
use App\Controller\AuthController;
use App\Controller\BlogController as PublicBlogController;
use App\Controller\ContactController;
use App\Controller\FeedbackController;
use App\Controller\HealthController;
use App\Controller\HomeServiceController;
use App\Controller\PricingPlanController;
use App\Controller\PricingSettingsController;
use App\Controller\ServiceController;
use App\Controller\SiteSettingController;
use App\Controller\TestimonialController;
use App\Controller\UploadController;
use App\Middleware\AdminAuthMiddleware;
use Psr\Container\ContainerInterface;
use Slim\App;
use Slim\Routing\RouteCollectorProxy;
use Slim\Views\PhpRenderer;

return static function (App $app, ContainerInterface $container): void {
    // Public.
    $app->get('/api/health', HealthController::class . ':health');
    $app->post('/api/auth/login', AuthController::class . ':login');
    $app->post('/api/contact', ContactController::class . ':submit');
    $app->get('/api/site-settings', SiteSettingController::class . ':show');
    $app->get('/api/services', ServiceController::class . ':index');
    $app->get('/api/home-services', HomeServiceController::class . ':home');
    $app->get('/api/pricing-plans', PricingPlanController::class . ':index');
    $app->get('/api/pricing-settings', PricingSettingsController::class . ':show');
    $app->get('/api/testimonials', TestimonialController::class . ':index');
    $app->get('/api/case-studies', \App\Controller\CaseStudyController::class . ':index');
    $app->get('/api/case-studies/{slug}', \App\Controller\CaseStudyController::class . ':show');
    $app->get('/api/blog', PublicBlogController::class . ':index');
    $app->get('/api/blog/{slug}', PublicBlogController::class . ':show');
    $app->get('/api/faqs', AdminFaqController::class . ':publicIndex');
    $app->get('/api/countries/markets', CountryMarketController::class . ':publicIndex');
    $app->get('/api/seo/page', SeoController::class . ':publicPage');
    $app->get('/api/seo/redirects', SeoController::class . ':publicRedirects');

    // Image uploads require an admin token; uploaded files are managed through content forms.
    $app->group('/api/uploads', function (RouteCollectorProxy $group): void {
        $group->post('/{type:(?:service|testimonial|case_study|blog_post|feedback_form|site_asset|country_market)}', UploadController::class . ':store');
    })->add(AdminAuthMiddleware::class);

    // Feedback form (public submission).
    $app->post('/api/feedback', FeedbackController::class . ':submit');
    $app->get('/api/feedback/approved', FeedbackController::class . ':approved');

    // Admin (Bearer / X-Admin-Token).
    $app->group('/api', function (RouteCollectorProxy $group): void {
        $group->post('/auth/logout', AuthController::class . ':logout');
        $group->get('/auth/me', AuthController::class . ':me');
        $group->patch('/admin/account/password', AccountController::class . ':changePassword');

        $group->get('/admin/insights', AdminOpsController::class . ':insights');
        $group->patch('/admin/content-order', AdminOpsController::class . ':reorderContent');
        $group->get('/admin/audit-log', AdminOpsController::class . ':audit');
        $group->get('/admin/backup', AdminOpsController::class . ':backup');
        $group->get('/admin/faqs', AdminFaqController::class . ':index');
        $group->get('/admin/countries', CountryMarketController::class . ':index');
        $group->post('/admin/countries', CountryMarketController::class . ':store');
        $group->patch('/admin/countries/order', CountryMarketController::class . ':reorder');
        $group->patch('/admin/countries/{id:[0-9]+}', CountryMarketController::class . ':update');
        $group->delete('/admin/countries/{id:[0-9]+}', CountryMarketController::class . ':destroy');
        $group->post('/admin/faqs', AdminFaqController::class . ':store');
        $group->patch('/admin/faqs/order', AdminFaqController::class . ':reorder');
        $group->patch('/admin/faqs/{id:[0-9]+}', AdminFaqController::class . ':update');
        $group->delete('/admin/faqs/{id:[0-9]+}', AdminFaqController::class . ':destroy');
        $group->get('/admin/seo/pages', SeoController::class . ':pages');
        $group->put('/admin/seo/pages', SeoController::class . ':savePage');
        $group->get('/admin/seo/redirects', SeoController::class . ':redirects');
        $group->post('/admin/seo/redirects', SeoController::class . ':createRedirect');
        $group->delete('/admin/seo/redirects/{id:[0-9]+}', SeoController::class . ':deleteRedirect');

        $group->get('/admin/site-settings', AdminSiteSettingController::class . ':show');
        $group->put('/admin/site-settings', AdminSiteSettingController::class . ':update');

        $group->get('/admin/services', AdminServiceController::class . ':index');
        $group->post('/admin/services', AdminServiceController::class . ':store');
        $group->get('/admin/services/{id:[0-9]+}', AdminServiceController::class . ':show');
        $group->patch('/admin/services/{id:[0-9]+}', AdminServiceController::class . ':update');
        $group->delete('/admin/services/{id:[0-9]+}', AdminServiceController::class . ':destroy');

        $group->get('/admin/home-services', AdminHomeServiceController::class . ':index');
        $group->post('/admin/home-services', AdminHomeServiceController::class . ':store');
        $group->patch('/admin/home-services/order', AdminHomeServiceController::class . ':reorder');
        $group->get('/admin/home-services/{id:[0-9]+}', AdminHomeServiceController::class . ':show');
        $group->patch('/admin/home-services/{id:[0-9]+}', AdminHomeServiceController::class . ':update');
        $group->delete('/admin/home-services/{id:[0-9]+}', AdminHomeServiceController::class . ':destroy');

        $group->get('/admin/pricing-plans', AdminPricingPlanController::class . ':index');
        $group->post('/admin/pricing-plans', AdminPricingPlanController::class . ':store');
        $group->patch('/admin/pricing-plans/bulk-publication', AdminPricingPlanController::class . ':bulkPublication');
        $group->patch('/admin/pricing-plans/{id:[0-9]+}', AdminPricingPlanController::class . ':update');
        $group->delete('/admin/pricing-plans/{id:[0-9]+}', AdminPricingPlanController::class . ':destroy');
        $group->get('/admin/pricing-settings', AdminPricingSettingsController::class . ':show');
        $group->put('/admin/pricing-settings', AdminPricingSettingsController::class . ':update');

        $group->get('/admin/testimonials', AdminTestimonialController::class . ':index');
        $group->post('/admin/testimonials', AdminTestimonialController::class . ':store');
        $group->get('/admin/testimonials/{id:[0-9]+}', AdminTestimonialController::class . ':show');
        $group->patch('/admin/testimonials/{id:[0-9]+}', AdminTestimonialController::class . ':update');
        $group->delete('/admin/testimonials/{id:[0-9]+}', AdminTestimonialController::class . ':destroy');

        $group->get('/admin/case-studies', CaseStudyController::class . ':index');
        $group->post('/admin/case-studies', CaseStudyController::class . ':store');
        $group->get('/admin/case-studies/{id:[0-9]+}', CaseStudyController::class . ':show');
        $group->patch('/admin/case-studies/{id:[0-9]+}', CaseStudyController::class . ':update');
        $group->delete('/admin/case-studies/{id:[0-9]+}', CaseStudyController::class . ':destroy');

        $group->get('/admin/blog', BlogController::class . ':index');
        $group->post('/admin/blog', BlogController::class . ':store');
        $group->get('/admin/blog/{id:[0-9]+}', BlogController::class . ':show');
        $group->patch('/admin/blog/{id:[0-9]+}', BlogController::class . ':update');
        $group->delete('/admin/blog/{id:[0-9]+}', BlogController::class . ':destroy');

        $group->get('/admin/contact-submissions', ContactSubmissionController::class . ':index');
        $group->get('/admin/contact-submissions/{id:[0-9]+}', ContactSubmissionController::class . ':show');
        $group->patch('/admin/contact-submissions/{id:[0-9]+}', ContactSubmissionController::class . ':update');
        $group->delete('/admin/contact-submissions/{id:[0-9]+}', ContactSubmissionController::class . ':destroy');

        $group->get('/admin/feedback', AdminFeedbackController::class . ':index');
        $group->get('/admin/feedback/{id:[0-9]+}', AdminFeedbackController::class . ':show');
        $group->patch('/admin/feedback/{id:[0-9]+}/status', AdminFeedbackController::class . ':updateStatus');
        $group->delete('/admin/feedback/{id:[0-9]+}', AdminFeedbackController::class . ':destroy');

    })->add(AdminAuthMiddleware::class);
};
