<?php include 'includes/header.php'; ?>

<section class="page-section fade-in-up">
    <div class="container">
        <div class="page-header">
            <h2>Projelerim</h2>
            <a href="index.php" class="btn btn-outline back-btn">← Ana Sayfaya Dön</a>
        </div>
        
        <p class="text-center" style="margin-bottom: 40px; color: var(--text-light);">
            Bu sayfadaki projeler veritabanından dinamik olarak AJAX ile çekilecektir. (Çok yakında!)
        </p>

        <!-- Bu container AJAX ile doldurulacak -->
        <div id="projects-container" class="projects-grid">
            
            <!-- Şimdilik statik bir örnek kart -->
            <div class="project-card fade-in-up delay-1">
                <div class="project-img"></div>
                <div class="project-info">
                    <h3>Kişisel Portfolyo Sitesi</h3>
                    <p>HTML, CSS, JS, PHP ve MySQL kullanarak geliştirilen tam kapsamlı dinamik portfolyo.</p>
                    <a href="#" class="btn btn-outline" style="margin-top:10px; width:100%; text-align:center;">İncele</a>
                </div>
            </div>

        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
