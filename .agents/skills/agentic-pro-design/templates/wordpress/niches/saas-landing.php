<?php
/**
 * Template Name: SaaS Landing Page
 * Description: Bootstrap 5 SaaS landing page with hero, features, pricing, testimonials, CTA
 * @package YourTheme
 */

wp_enqueue_style('bootstrap', 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css', [], '5.3.2');
wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap', [], null);

$hero_headline = get_theme_mod('hero_headline', 'Build faster with our platform');
$hero_subheadline = get_theme_mod('hero_subheadline', 'The all-in-one solution for modern teams. Start free today.');
$hero_cta_primary = get_theme_mod('hero_cta_primary', 'Get started free');
$hero_cta_secondary = get_theme_mod('hero_cta_secondary', 'See how it works');
$hero_social_proof = get_theme_mod('hero_social_proof', 'Trusted by 2,000+ teams worldwide');
$features_headline = get_theme_mod('features_headline', 'Everything you need to grow');
$features_subheadline = get_theme_mod('features_subheadline', 'All the tools you need in one place.');
$pricing_headline = get_theme_mod('pricing_headline', 'Simple, transparent pricing');
$pricing_subheadline = get_theme_mod('pricing_subheadline', 'Start free. Upgrade when you need to.');
$cta_headline = get_theme_mod('cta_headline', 'Ready to get started?');
$cta_subtext = get_theme_mod('cta_subtext', 'Start your 14-day free trial today. No credit card required.');
$brand = get_bloginfo('name');

get_header();
?>

<style>
:root{--bs-primary:#6366F1;--bs-primary-hover:#4F46E5;--bs-accent:#10B981;--bs-secondary:#F59E0B}
body{font-family:'Inter',sans-serif}
.btn-primary{background-color:var(--bs-primary);border-color:var(--bs-primary)}
.btn-primary:hover{background-color:var(--bs-primary-hover);border-color:var(--bs-primary-hover)}
.hero-section{padding:7rem 0 5rem;background:linear-gradient(135deg,#EEF2FF 0%,#fff 100%)}
.feature-card{border:1px solid #E5E7EB;border-radius:.75rem;transition:box-shadow .2s,transform .2s}
.feature-card:hover{transform:translateY(-3px);box-shadow:0 12px 30px rgba(99,102,241,.12)}
.pricing-card{border:1px solid #E5E7EB;border-radius:1rem}
.pricing-card.popular{border-color:var(--bs-primary);box-shadow:0 0 0 1px var(--bs-primary)}
.cta-section{background:linear-gradient(135deg,var(--bs-primary),#4338CA)}
footer{background:#111827;color:#9CA3AF}
footer a{color:#9CA3AF;text-decoration:none}
footer a:hover{color:#fff}
@media(prefers-reduced-motion:reduce){*{transition-duration:0.01ms!important}}
</style>

<!-- NAV -->
<nav class="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
  <div class="container">
    <a class="navbar-brand d-flex align-items-center gap-2 fw-bold" href="<?php echo esc_url(home_url('/')); ?>" style="color:var(--bs-primary)">
      <div class="bg-primary d-flex align-items-center justify-content-center rounded-2" style="width:32px;height:32px">
        <svg width="18" height="18" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
      </div>
      <?php echo esc_html($brand); ?>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="mainNav">
      <?php wp_nav_menu(['theme_location'=>'primary','container'=>false,'menu_class'=>'navbar-nav ms-auto mb-2 mb-lg-0','fallback_cb'=>false]); ?>
      <div class="d-flex gap-2 ms-lg-3">
        <a href="<?php echo esc_url(wp_login_url()); ?>" class="btn btn-outline-secondary btn-sm">Sign in</a>
        <a href="<?php echo esc_url(home_url('/signup')); ?>" class="btn btn-primary btn-sm">Get started free</a>
      </div>
    </div>
  </div>
</nav>

<!-- HERO -->
<section class="hero-section">
  <div class="container">
    <div class="row align-items-center">
      <div class="col-lg-6">
        <h1 class="display-4 fw-bold mb-3"><?php echo esc_html($hero_headline); ?></h1>
        <p class="lead text-muted mb-4"><?php echo esc_html($hero_subheadline); ?></p>
        <div class="d-flex gap-3 flex-wrap mb-4">
          <a href="<?php echo esc_url(home_url('/signup')); ?>" class="btn btn-primary btn-lg shadow"><?php echo esc_html($hero_cta_primary); ?></a>
          <a href="#demo" class="btn btn-outline-secondary btn-lg"><?php echo esc_html($hero_cta_secondary); ?></a>
        </div>
        <p class="text-muted small"><?php echo esc_html($hero_social_proof); ?></p>
      </div>
      <div class="col-lg-6 mt-4 mt-lg-0">
        <?php if (has_custom_logo()) { the_custom_logo(); } else { ?>
          <div class="bg-light rounded-4 p-5 text-center text-muted">Hero visual placeholder</div>
        <?php } ?>
      </div>
    </div>
  </div>
</section>

<!-- FEATURES -->
<section class="py-5 bg-white">
  <div class="container">
    <div class="text-center mb-5">
      <h2 class="display-6 fw-bold mb-3"><?php echo esc_html($features_headline); ?></h2>
      <p class="lead text-muted"><?php echo esc_html($features_subheadline); ?></p>
    </div>
    <div class="row g-4">
      <?php
      $cards = json_decode(get_theme_mod('feature_cards', json_encode([
        ['title'=>'Feature One','icon'=>'⚡','desc'=>'Powerful feature that saves you time.'],
        ['title'=>'Feature Two','icon'=>'🔒','desc'=>'Enterprise-grade security built in.'],
        ['title'=>'Feature Three','icon'=>'📈','desc'=>'Analytics that help you grow.'],
        ['title'=>'Feature Four','icon'=>'🔄','desc'=>'Seamless integrations with your tools.'],
        ['title'=>'Feature Five','icon'=>'🌍','desc'=>'Built for teams around the world.'],
        ['title'=>'Feature Six','icon'=>'💡','desc'=>'Smart automation that works for you.'],
      ])), true) ?: [];
      foreach ($cards as $card) :
      ?>
        <div class="col-md-6 col-lg-4">
          <div class="feature-card p-4 h-100">
            <div class="mb-3" style="font-size:2rem"><?php echo esc_html($card['icon'] ?? '✓'); ?></div>
            <h5 class="fw-bold mb-2"><?php echo esc_html($card['title'] ?? ''); ?></h5>
            <p class="text-muted small mb-0"><?php echo esc_html($card['desc'] ?? ''); ?></p>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- PRICING -->
<section class="py-5 bg-light" id="pricing">
  <div class="container">
    <div class="text-center mb-5">
      <h2 class="display-6 fw-bold mb-3"><?php echo esc_html($pricing_headline); ?></h2>
      <p class="lead text-muted mb-4"><?php echo esc_html($pricing_subheadline); ?></p>
    </div>
    <div class="row justify-content-center g-4">
      <?php
      $tiers = json_decode(get_theme_mod('pricing_tiers', json_encode([
        ['name'=>'Starter','price'=>'$19','period'=>'/mo','features'=>['Feature 1','Feature 2','Feature 3'],'cta'=>'Get started','popular'=>false],
        ['name'=>'Pro','price'=>'$49','period'=>'/mo','features'=>['Everything in Starter','Feature A','Feature B','Feature C'],'cta'=>'Get started','popular'=>true],
        ['name'=>'Business','price'=>'$99','period'=>'/mo','features'=>['Everything in Pro','Feature X','Priority support','Custom integrations'],'cta'=>'Get started','popular'=>false],
      ])), true) ?: [];
      foreach ($tiers as $i => $tier) :
        $pop = $tier['popular'] ?? false;
      ?>
        <div class="col-md-6 col-lg-4">
          <div class="card pricing-card h-100<?php if ($pop) echo ' popular shadow'; ?>">
            <div class="card-body d-flex flex-column p-4">
              <h5 class="fw-bold mb-1"><?php echo esc_html($tier['name']); ?></h5>
              <p class="text-muted small mb-3">For growing teams</p>
              <div class="mb-4">
                <span class="display-5 fw-bold"><?php echo esc_html($tier['price']); ?></span>
                <span class="text-muted"><?php echo esc_html($tier['period']); ?></span>
              </div>
              <ul class="list-unstyled mb-4 flex-grow-1">
                <?php foreach (($tier['features'] ?? []) as $f) : ?>
                  <li class="mb-2 d-flex align-items-start gap-2">
                    <svg class="text-success mt-1" width="16" height="16" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                    <?php echo esc_html($f); ?>
                  </li>
                <?php endforeach; ?>
              </ul>
              <a href="<?php echo esc_url(home_url('/checkout')); ?>" class="btn <?php echo $pop ? 'btn-primary' : 'btn-outline-primary'; ?> w-100"><?php echo esc_html($tier['cta']); ?></a>
            </div>
          </div>
        </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="cta-section py-5">
  <div class="container text-center">
    <h2 class="display-6 fw-bold text-white mb-3"><?php echo esc_html($cta_headline); ?></h2>
    <p class="lead text-white opacity-75 mb-4"><?php echo esc_html($cta_subtext); ?></p>
    <a href="<?php echo esc_url(home_url('/signup')); ?>" class="btn btn-light btn-lg fw-bold px-5"><?php echo esc_html($hero_cta_primary); ?></a>
  </div>
</section>

<!-- FOOTER -->
<footer class="pt-5 pb-4">
  <div class="container">
    <div class="row g-4 mb-4">
      <div class="col-lg-4">
        <div class="fw-bold text-white mb-3"><?php echo esc_html($brand); ?></div>
        <p class="small text-secondary mb-3"><?php bloginfo('description'); ?></p>
        <?php if (has_nav_menu('social')) wp_nav_menu(['theme_location'=>'social','container'=>false,'menu_class'=>'list-unstyled d-flex gap-3']); ?>
      </div>
      <?php if (has_nav_menu('footer')) { ?>
        <div class="col">
          <?php wp_nav_menu(['theme_location'=>'footer','container'=>false,'menu_class'=>'list-unstyled small']); ?>
        </div>
      <?php } ?>
    </div>
    <hr class="border-secondary">
    <div class="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 pt-3">
      <p class="small text-secondary mb-0">&copy; <?php echo gmdate('Y'); ?> <?php bloginfo('name'); ?>. All rights reserved.</p>
      <div class="d-flex gap-4 small">
        <a href="<?php echo esc_url(home_url('/privacy')); ?>">Privacy</a>
        <a href="<?php echo esc_url(home_url('/terms')); ?>">Terms</a>
      </div>
    </div>
  </div>
</footer>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<?php get_footer(); ?>
