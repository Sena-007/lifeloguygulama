# 🚀 PRD: Kişisel Yaşam Rehberim (LifeLog & Insights)

## 1. Ürün Özeti
Kullanıcıların geçmiş aktivitelerini (film, müzik, gezi) ve gelecek planlarını tek bir merkezde topladığı, yapay zeka desteğiyle bu verilerden anlamlı tavsiyeler aldığı bir **Kişisel Yaşam İşletim Sistemi** (Personal OS) web uygulamasıdır.

---

## 2. Hedef Kitle ve Problem Tanımı
* **Problem:** İzlenen filmlerin unutulması, gidilecek yerlerin farklı listelerde (notlar, Instagram kaydedilenler vb.) dağınık kalması.
* **Çözüm:** Tüm yaşam verilerini tek bir düzenli veri tabanında toplamak ve bu verilerden akıllı çıkarımlar yapmak.

---

## 3. Temel Özellikler (MVP Kapsamı)

### 🧩 Faz 1: Kullanıcı Yönetimi
* **Kayıt/Giriş:** E-posta veya Google ile güvenli giriş.
* **Profil:** Kullanıcının temel ilgi alanlarını seçtiği bir başlangıç ekranı.

### 📝 Faz 2: Veri Giriş ve Yönetim (Kategoriler)
Kullanıcılar aşağıdaki başlıklar altında veri ekleyebilir, silebilir ve güncelleyebilir:
* 🎬 **İzlediklerim:** Film/Dizi adı, Türü, Kullanıcı Puanı (1-5), İzlenme Tarihi.
* 🎵 **Dinlediklerim:** Sanatçı adı, Albüm/Şarkı, Ruh hali (Mutlu, Odaklanmış vb.).
* 📍 **Gezilecek Yerler:** Şehir/Mekan adı, Durum (Gidildi / Planlanıyor), Notlar.
* 🎨 **Hobiler:** Aktivite adı, Geçirilen süre, İlerleme durumu.

### 🤖 Faz 3: Yapay Zeka Destekli Analiz (Insights)
* **Özetleme:** "Bu ay toplam 12 saat film izledin ve en çok Anadolu mutfağı üzerine mekanları araştırdın."
* **Tavsiye Motoru:** Mevcut verilere dayanarak (Örn: Bilim kurgu seven birine) OpenAI API kullanarak haftalık 3 yeni öneri sunulması.

---

## 4. Teknik Mimari ve Araçlar

| Katman | Teknoloji Seçimi | Neden? |
| :--- | :--- | :--- |
| **Frontend** | **Next.js (React)** | Hızlı, modern ve SEO dostu. |
| **Backend/DB** | **Supabase** | Veri tabanı ve kullanıcı girişi işlemlerini çok basitleştirir. |
| **Yapay Zeka** | **OpenAI SDK (GPT-4o)** | En gelişmiş doğal dil işleme ve tavsiye yeteneği. |
| **Stil (UI)** | **Tailwind CSS** | Hızlı ve şık tasarım bileşenleri oluşturmak için. |

---

## 5. Kullanıcı Akış Şeması (User Flow)
1. **Hoşgeldin Ekranı:** Giriş yap veya Kaydol.
2. **Dashboard:** Son eklenen 5 öğe ve AI tarafından hazırlanan "Günün Analizi".
3. **Ekleme Formu:** Kategori seçimi -> Veri girişi -> Kaydet.
4. **Keşfet Sekmesi:** AI'nın önerdiği yeni film, mekan veya hobi önerileri listesi.

---

## 6. Gelecek Planları (V2.0)
* Sosyal özellikler (Arkadaşların listelerini görme).
* Spotify ve Netflix API entegrasyonu (Verilerin otomatik çekilmesi).
* Mobil uygulama (PWA veya React Native).

---
*Bu doküman projenin temel rehberidir. Geliştirme sürecinde ihtiyaçlara göre güncellenecektir.