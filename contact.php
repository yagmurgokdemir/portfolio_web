<?php include 'includes/header.php'; ?>

<section class="page-section fade-in-up">
    <div class="container">
        <div class="page-header">
            <h2>İletişim</h2>
            <a href="index.php" class="btn btn-outline back-btn">← Ana Sayfaya Dön</a>
        </div>
        
        <div class="floating-ball page-ball" data-speed="-0.04"></div>
        <div class="contact-wrapper">
            <div class="contact-info fade-in-up delay-1">
                <h3>Bana Ulaşın</h3>
                <p>Projeleriniz hakkında konuşmak, iş birliği yapmak veya sadece merhaba demek isterseniz formu doldurabilirsiniz. Size en kısa sürede dönüş yapacağım!</p>
                <ul class="info-list">
                    <li>📍 İstanbul, Türkiye</li>
                    <li>📧 yagmur@shotly.com</li>
                </ul>
            </div>

            <div class="contact-form-container fade-in-up delay-2">
                <form id="contactForm" class="contact-form" action="process_contact.php" method="POST">
                    <div class="form-group">
                        <label for="name">Adınız Soyadınız</label>
                        <input type="text" id="name" name="name" placeholder="Adınızı girin">
                        <span class="error-msg" id="nameError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="email">E-posta Adresiniz</label>
                        <input type="email" id="email" name="email" placeholder="E-posta adresinizi girin">
                        <span class="error-msg" id="emailError"></span>
                    </div>

                    <div class="form-group">
                        <label for="message">Mesajınız</label>
                        <textarea id="message" name="message" rows="5" placeholder="Mesajınızı buraya yazın..."></textarea>
                        <span class="error-msg" id="messageError"></span>
                    </div>

                    <button type="submit" class="btn btn-primary" style="width: 100%;">Mesajı Gönder</button>
                </form>
            </div>
        </div>
    </div>
</section>

<?php include 'includes/footer.php'; ?>
