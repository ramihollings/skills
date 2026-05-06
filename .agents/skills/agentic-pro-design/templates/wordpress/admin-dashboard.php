<?php
/**
 * Template Name: Admin Dashboard
 * Description: Bootstrap-based admin dashboard shell with sidebar, KPIs, charts, table
 * @package YourTheme
 */

wp_enqueue_style( 'bootstrap', 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css', array(), '5.3.2' );
wp_enqueue_style( 'admin-dash', get_template_directory_uri() . '/assets/css/admin-dash.css', array(), '1.0' );

get_header();
?>

<div class="d-flex" style="min-height:100vh">

  <!-- Sidebar -->
  <aside class="sidebar bg-white border-end" style="width:260px;flex-shrink:0;position:sticky;top:0;height:100vh;overflow-y:auto">
    <div class="sidebar-brand p-3 border-bottom fw-bold fs-5 text-primary">
      <a href="<?php echo esc_url( admin_url() ); ?>" class="text-primary text-decoration-none d-flex align-items-center gap-2">
        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
        <?php bloginfo( 'name' ); ?>
      </a>
    </div>
    <nav class="py-2">
      <?php wp_nav_menu( array(
        'theme_location' => 'admin_nav',
        'container'      => false,
        'menu_class'     => 'nav flex-column',
        'fallback_cb'    => false,
      ) ); ?>
    </nav>
    <div class="mt-auto p-3 border-top">
      <?php $user = wp_get_current_user(); ?>
      <div class="d-flex align-items-center gap-2">
        <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style="width:36px;height:36px">
          <?php echo esc_html( substr( $user->display_name ?? 'A', 0, 2 ) ); ?>
        </div>
        <div>
          <div class="small fw-semibold"><?php echo esc_html( $user->display_name ?? 'Admin' ); ?></div>
          <div class="small text-muted"><?php echo esc_html( implode( ', ', array_slice( $user->roles ?? ['Administrator'], 0, 1 ) ) ); ?></div>
        </div>
      </div>
    </div>
  </aside>

  <!-- Main -->
  <div class="flex-grow-1" style="background:#F9FAFB">

    <!-- Topbar -->
    <header class="bg-white border-bottom d-flex align-items-center justify-content-between px-4 py-3 sticky-top" style="z-index:10">
      <div class="d-flex align-items-center gap-3">
        <input type="search" class="form-control form-control-sm" placeholder="Search..." style="width:260px" aria-label="Search">
      </div>
      <div class="d-flex align-items-center gap-2">
        <button class="btn btn-light btn-sm position-relative p-2" aria-label="Notifications">
          <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
          <span class="position-absolute rounded-circle" style="top:6px;right:6px;width:8px;height:8px;background:#EF4444;border:2px solid #fff"></span>
        </button>
        <?php $user = wp_get_current_user(); ?>
        <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style="width:32px;height:32px;font-size:.75rem">
          <?php echo esc_html( substr( $user->display_name ?? 'A', 0, 2 ) ); ?>
        </div>
      </div>
    </header>

    <!-- Page content -->
    <main class="p-4 p-lg-5">

      <!-- Page header -->
      <div class="mb-5">
        <h1 class="h3 fw-bold mb-1"><?php the_title(); ?></h1>
        <p class="text-muted small mb-0"><?php esc_html_e( 'Here\'s what\'s happening with your business.', 'yourtheme' ); ?></p>
      </div>

      <!-- KPIs -->
      <?php
      $kpis = apply_filters( 'admin_dashboard_kpis', [
        ['label' => 'Total Revenue',   'value' => '$48,290', 'delta' => '+12.5%', 'context' => 'vs $42,940 last month'],
        ['label' => 'Active Users',     'value' => '1,847',   'delta' => '+8.3%',  'context' => 'vs 1,706 last month'],
        ['label' => 'New Orders',       'value' => '312',     'delta' => '+22.1%', 'context' => 'vs 256 last month'],
        ['label' => 'Conversion Rate',  'value' => '3.84%',   'delta' => '-0.2%',  'context' => 'vs 3.86% last month'],
      ] );
      ?>
      <div class="row g-4 mb-4">
        <?php foreach ( $kpis as $kpi ) : ?>
          <div class="col-sm-6 col-xl-3">
            <div class="kpi-card bg-white border rounded-3 p-4">
              <div class="text-muted small fw-medium mb-2"><?php echo esc_html( $kpi['label'] ); ?></div>
              <div class="fw-bold mb-1" style="font-size:1.75rem;line-height:1"><?php echo esc_html( $kpi['value'] ); ?></div>
              <span class="badge <?php echo str_starts_with( $kpi['delta'], '+' ) ? 'text-success bg-success-subtle' : 'text-danger bg-danger-subtle'; ?> rounded-pill">
                <?php echo esc_html( $kpi['delta'] ); ?>
              </span>
              <div class="text-muted small mt-1"><?php echo esc_html( $kpi['context'] ); ?></div>
            </div>
          </div>
        <?php endforeach; ?>
      </div>

      <!-- Chart placeholder -->
      <div class="row g-4 mb-4">
        <div class="col-lg-8">
          <div class="bg-white border rounded-3 p-4">
            <div class="d-flex align-items-center justify-content-between mb-4">
              <h2 class="h6 fw-semibold mb-0">Revenue Over Time</h2>
              <select class="form-select form-select-sm" style="width:auto">
                <option>Last 30 days</option><option>Last 7 days</option><option>Last 90 days</option>
              </select>
            </div>
            <div class="d-flex align-items-end gap-2" style="height:180px">
              <?php foreach ( [65,45,80,55,90,70,95,60,85,75,100,80] as $h ) : ?>
                <div class="flex-grow-1 rounded-top" style="height:<?php echo esc_attr( $h ); ?>%;background:#6366F1;opacity:.5" title="Day"></div>
              <?php endforeach; ?>
            </div>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="bg-white border rounded-3 p-4 h-100">
            <h2 class="h6 fw-semibold mb-4">Traffic Sources</h2>
            <div class="d-flex align-items-center justify-content-center" style="height:180px">
              <div class="rounded-circle" style="width:120px;height:120px;border:8px solid #6366F1;border-top-color:#F59E0B;border-right-color:#10B981"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Data table -->
      <div class="bg-white border rounded-3 overflow-hidden mb-4">
        <div class="d-flex align-items-center justify-content-between p-4 border-bottom">
          <h2 class="h6 fw-semibold mb-0">Recent Orders</h2>
          <button class="btn btn-outline-secondary btn-sm">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            Export
          </button>
        </div>
        <div class="table-responsive">
          <table class="table align-middle mb-0">
            <thead>
              <tr>
                <th class="px-4 py-3 text-xs fw-semibold text-muted text-uppercase">Customer</th>
                <th class="px-4 py-3 text-xs fw-semibold text-muted text-uppercase">Status</th>
                <th class="px-4 py-3 text-xs fw-semibold text-muted text-uppercase">Amount</th>
                <th class="px-4 py-3 text-xs fw-semibold text-muted text-uppercase text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              <?php
              $orders = apply_filters( 'admin_dashboard_orders', [
                ['name' => 'Alex Lord', 'email' => 'alex@example.com', 'status' => 'Active', 'amount' => '$2,490'],
                ['name' => 'Sarah Chen', 'email' => 'sarah@example.com', 'status' => 'Active', 'amount' => '$1,820'],
                ['name' => 'Mike Ross', 'email' => 'mike@example.com', 'status' => 'Pending', 'amount' => '$940'],
              ] );
              foreach ( $orders as $row ) :
              ?>
                <tr class="border-bottom" style="border-color:#F3F4F6">
                  <td class="px-4 py-3">
                    <div class="d-flex align-items-center gap-2">
                      <div class="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fw-bold" style="width:32px;height:32px;font-size:.75rem">
                        <?php echo esc_html( substr( $row['name'], 0, 2 ) ); ?>
                      </div>
                      <div>
                        <div class="fw-medium small"><?php echo esc_html( $row['name'] ); ?></div>
                        <div class="text-muted small"><?php echo esc_html( $row['email'] ); ?></div>
                      </div>
                    </div>
                  </td>
                  <td class="px-4 py-3">
                    <span class="badge rounded-pill <?php echo $row['status'] === 'Active' ? 'text-success bg-success-subtle' : 'text-warning bg-warning-subtle'; ?>">
                      <?php echo esc_html( $row['status'] ); ?>
                    </span>
                  </td>
                  <td class="px-4 py-3 fw-medium"><?php echo esc_html( $row['amount'] ); ?></td>
                  <td class="px-4 py-3 text-end"><button class="btn btn-sm btn-link text-muted p-0">Edit</button></td>
                </tr>
              <?php endforeach; ?>
            </tbody>
          </table>
        </div>
        <div class="d-flex align-items-center justify-content-between px-4 py-3 border-top">
          <span class="text-muted small">Showing 1–10 of 48 results</span>
          <?php the_posts_pagination(); ?>
        </div>
      </div>

    </main>
  </div>
</div>

<?php get_footer(); ?>