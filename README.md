# AGRILIFE – Nền Tảng Phân Bón Nông Nghiệp Thông Minh

## Giới thiệu

**AGRILIFE** là landing page bán hàng online cho thương hiệu phân bón nông nghiệp, hướng đến nông dân và đại lý phân bón trên toàn Việt Nam. Website tập trung vào hiệu quả cây trồng, năng suất cao và canh tác bền vững.

> 💡 **Tinh thần thiết kế**: Không chỉ là bán phân bón – mà là **giải pháp nông nghiệp**, **đồng hành cùng nông dân**, **công nghệ + bền vững**.

---

## Cấu trúc dự án

```
agrilife landingpage/
├── index.html          # Trang chính (toàn bộ nội dung)
├── style.css           # Toàn bộ CSS, responsive, animations
├── script.js           # JavaScript: menu, filter, form, UX
├── hero_banner.png     # Ảnh hero banner (cánh đồng xanh)
├── product_grid.png    # Ảnh sản phẩm
└── README.md           # File này
```

---

## Công nghệ sử dụng

| Công nghệ | Mô tả |
|-----------|-------|
| **HTML5** | Cấu trúc semantic, SEO-ready |
| **CSS3** | Responsive (mobile-first), CSS Variables, Animations |
| **Vanilla JavaScript** | Không phụ thuộc framework |
| **Google Fonts** | Roboto |
| **Font Awesome 6** | Icon bộ |

### Không cần cài đặt thêm – chạy trực tiếp trên trình duyệt!

---

## Hướng dẫn chạy project

### Cách 1: Mở trực tiếp (đơn giản nhất)
```
Double-click vào file index.html
```

### Cách 2: Dùng Live Server (VS Code)
1. Cài extension **Live Server** trong VS Code
2. Chuột phải vào `index.html` → **Open with Live Server**
3. Trình duyệt tự động mở tại `http://127.0.0.1:5500`

### Cách 3: Dùng Python HTTP Server
```bash
# Python 3
python -m http.server 8080

# Truy cập: http://localhost:8080
```

---

## Màu sắc thương hiệu

| Tên | Mã màu | Ý nghĩa |
|-----|--------|---------|
| Cam đất | `#D68A28` | Đại diện đất & dinh dưỡng (màu chính) |
| Xanh lá | `#4DAA50` | Đại diện cây trồng & phát triển (màu phụ) |
| Trắng | `#FFFFFF` | Nền sạch, hiện đại |

---

## Cách chỉnh sửa nội dung

### ✏️ Thay đổi thông tin liên hệ
Mở `index.html`, tìm phần **footer** và phần **contact__details**:
```html
<!-- Địa chỉ -->
<span>123 Nguyễn Văn Linh, Quận 7, TP.HCM</span>

<!-- Hotline -->
<a href="tel:0901234567">0901.234.567</a>
```

### ✏️ Thêm / Sửa sản phẩm
Tìm section `id="products"` trong `index.html`. Copy một `.product-card` và thay thế:
- `data-category`: `npk` | `organic` | `special`
- Màu gradient trong `style="background:..."`
- Tên, mô tả, giá sản phẩm

### ✏️ Thay logo thật
Tìm phần logo trong `<header>` và `<footer>`, thay thẻ `<svg>` bằng:
```html
<img src="logo.png" alt="AGRILIFE Logo" width="48" height="48" />
```

### ✏️ Thay ảnh hero
Thay file `hero_banner.png` bằng ảnh của bạn (giữ nguyên tên file), hoặc sửa trong `index.html`:
```html
<img src="TEN_ANH_CUA_BAN.jpg" alt="Cánh đồng AGRILIFE" class="hero__img" />
```

### ✏️ Chỉnh màu sắc
Mở `style.css`, sửa trong `:root`:
```css
--clr-primary:   #D68A28;   /* Màu cam chính */
--clr-secondary: #4DAA50;   /* Màu xanh phụ */
```

---

## Tính năng nổi bật

- ✅ **Sticky header** – thanh điều hướng dính khi scroll
- ✅ **Hamburger menu** – menu thu gọn trên mobile
- ✅ **Product filter** – lọc sản phẩm theo danh mục
- ✅ **Form validation** – kiểm tra nhập liệu thời gian thực
- ✅ **Scroll-to-top** – nút quay lên đầu trang
- ✅ **Reveal animations** – hiệu ứng xuất hiện khi scroll
- ✅ **Marquee ticker** – băng chuyển sản phẩm liên tục
- ✅ **Mobile-first responsive** – tối ưu mọi màn hình

---

## Thiết kế bởi
**Minh Đỗ**

---

*AGRILIFE – Dinh dưỡng chuẩn · Cây khỏe mạnh · Mùa vụ bội thu*
