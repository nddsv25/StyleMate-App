// --- DỮ LIỆU CẤU HÌNH ---
const bodyShapeImages = {
    pear: "https://pos.nvncdn.com/4ef0bf-108661/art/artCT/20230505_c9n1dJGV.png",
    apple: "https://giadinh.mediacdn.vn/296230595582509056/2024/9/25/dang-nguoi-qua-tao-co-gi-dac-biet480x480-10251944-1727232461579-17272324712361798371807.jpeg",
    rectangle: "https://baoduyenbabyhouse.com/wp-content/uploads/2022/03/rectangle.jpg",
    hourglass: "https://cdn.shopify.com/s/files/1/0487/5321/3590/files/Hourglass_Figure_480x480.jpg?v=1685446950",
    inverted_triangle: "https://i.pinimg.com/originals/08/84/85/088485e1f31fb06c3e13ee11608d4935.jpg" 
};

// DỮ LIỆU TỦ ĐỒ (Đã cân bằng Nam - Nữ - Unisex)
const initialWardrobe = [
    // --- ÁO (TOPS) ---
    {
        id: 1, category: "top", name: "Áo Croptop",
        image: "https://cdn.kkfashion.vn/22115-large_default/ao-croptop-nu-tay-ngan-buoc-no-eo-asm13-15.jpg",
        fit: "tight", length: "short", season: "hot", context: "hangout", color: "white",
        gender: "female" // Nữ
    },
    {
        id: 2, category: "top", name: "Áo Polo Nam",
        image: "https://aristino.com/Data/upload/images/ADV03008/ao-polo-nam-aristino-APS067S3-01.jpg",
        fit: "regular", length: "regular", season: "hot", context: "all", color: "white",
        gender: "male" // Nam (Mới thêm để cân bằng)
    },
    {
        id: 3, category: "top", name: "Áo Sweater",
        image: "https://down-vn.img.susercontent.com/file/vn-11134208-7r98o-lljwtxfhpubs81",
        fit: "oversized", length: "regular", season: "cold", context: "all", color: "navy",
        gender: "unisex" // Nam và Nữ
    },
    {
        id: 4, category: "top", name: "Áo Hoodie",
        image: "https://down-vn.img.susercontent.com/file/sg-11134201-22110-5878njhg4ejve7",
        fit: "oversized", length: "regular", season: "cold", context: "all", color: "grey",
        gender: "unisex" // Nam và Nữ
    },
    {
        id: 5, category: "top", name: "Áo Sơ mi Trắng",
        image: "https://pictures.kartmax.in/live/inside/800x800/sites/9s145MyZrWdIAwpU0JYS/product-images/pioneer_white_cotton_slim_collar_shirt_16849931483601(twillwhite)_1.jpg",
        fit: "regular", length: "regular", season: "cool", context: "school", color: "white",
        gender: "unisex" // Nam và Nữ
    },
    {
        id: 6, category: "top", name: "Áo Thun Cơ Bản",
        image: "https://dosi-in.com/images/detailed/42/CDL4_1.jpg",
        fit: "regular", length: "regular", season: "hot", context: "all", color: "black",
        gender: "unisex" // Nam và Nữ
    },
    
    // --- QUẦN (BOTTOMS) ---
    {
        id: 7, category: "bottom", name: "Quần Short Jeans",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lxki9vx479ax84",
        fit: "tight", waist: "regular", context: "hangout", color: "blue",
        gender: "female" // Nữ (Short ngắn thường cho nữ)
    },
    {
        id: 8, category: "bottom", name: "Quần Short Kaki",
        image: "https://bizweb.dktcdn.net/100/345/647/products/quan-short-kaki-nam-co-gian-basic-torano-3.jpg",
        fit: "straight", waist: "regular", context: "hangout", color: "beige",
        gender: "male" // Nam (Short dài ngang gối cho nam)
    },
    {
        id: 9, category: "bottom", name: "Quần Ống loe",
        image: "https://5.imimg.com/data5/SELLER/Default/2020/8/YH/IE/YW/26251255/knitting-women-denim-jeans-1000x1000.jpg",
        fit: "tight_flare", waist: "high", context: "all", color: "blue",
        gender: "female" // Nữ
    },
    {
        id: 10, category: "bottom", name: "Quần Tây (Vải)",
        image: "https://4menshop.com/images/thumbs/2022/02/quan-tay-tron-regular-mau-den-qt026-16143.jpg",
        fit: "straight", waist: "regular", context: "school", color: "black",
        gender: "unisex" // Cả 2 đều mặc đi học được
    },
    {
        id: 11, category: "bottom", name: "Quần Jeans Ống rộng",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lqm2qkbf3w7m95",
        fit: "wide", waist: "high", context: "all", color: "blue",
        gender: "unisex" // Trend Gen Z
    },

    // --- GIÀY (SHOES) ---
    {
        id: 12, category: "shoes", name: "Sneaker Trắng",
        image: "https://cf.shopee.vn/file/bd4104b5a81ee2a4cefaefa66f6751c2",
        context: "all", color: "white",
        gender: "unisex"
    },
    {
        id: 13, category: "shoes", name: "Dép Lê",
        image: "https://i.ebayimg.com/images/g/JiIAAOSwVRpjiuCi/s-l500.jpg",
        context: "hangout", color: "black",
        gender: "unisex"
    },
    {
        id: 14, category: "shoes", name: "Giày Chạy bộ",
        image: "https://down-vn.img.susercontent.com/file/vn-11134207-7r98o-lpxo8oxh2cs7c4",
        context: "all", color: "grey",
        gender: "unisex"
    },
    {
        id: 15, category: "shoes", name: "Sandals Quai hậu",
        image: "https://down-vn.img.susercontent.com/file/3436ed33f96cab6b55ba95a0dcba67af",
        context: "school", color: "black",
        gender: "unisex"
    }
];

let myWardrobe = JSON.parse(localStorage.getItem('styleMateWardrobe')) || initialWardrobe;

function saveToStorage() {
    localStorage.setItem('styleMateWardrobe', JSON.stringify(myWardrobe));
}

function switchTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.remove('hidden');
    event.currentTarget.classList.add('active');
    if(tabId === 'wardrobe') renderWardrobe();
}

function updateBodyShapeIcon() {
    const shape = document.getElementById('bodyShape').value;
    document.getElementById('bodyShapeIcon').src = bodyShapeImages[shape];
}

updateBodyShapeIcon();

// --- LOGIC PHỐI ĐỒ (ĐÃ CẬP NHẬT GIỚI TÍNH & FIX LỖI) ---
function suggestOutfit() {
    // 1. Lấy thông tin đầu vào
    const gender = document.getElementById('gender').value; 
    const height = parseInt(document.getElementById('height').value);
    const bodyShape = document.getElementById('bodyShape').value;
    const faceShape = document.getElementById('faceShape').value;
    const weather = document.getElementById('weather').value;
    const occasion = document.getElementById('occasion').value;

    let logs = []; // Lưu lại lý do chọn đồ

    // --- HÀM KIỂM TRA ĐIỀU KIỆN CHUNG (Helper) ---
    const isValidItem = (item) => {
        // 1. Kiểm tra Giới tính
        if (gender !== 'other') {
            // Nếu đồ không phải Unisex và không đúng giới tính đã chọn -> Loại
            if (item.gender !== 'unisex' && item.gender !== gender) return false;
        }

        // 2. Kiểm tra Mùa (Weather)
        if (weather === 'hot' && item.season === 'cold') return false;
        if (weather === 'cold' && item.season === 'hot') return false;

        // 3. Kiểm tra Hoàn cảnh (Occasion)
        if (occasion === 'school' && item.context === 'hangout') return false;
        
        return true;
    };

    // --- BƯỚC 1: CHỌN ÁO (TOP) ---
    let validTops = myWardrobe.filter(item => item.category === 'top' && isValidItem(item));

    if (validTops.length === 0) {
        alert(`Rất tiếc! Không tìm thấy chiếc ÁO nào phù hợp với điều kiện:\n- Giới tính: ${gender}\n- Thời tiết: ${weather}\n- Hoàn cảnh: ${occasion}\n\nHãy thêm áo mới vào tủ đồ nhé!`);
        return;
    }
    const selectedTop = validTops[Math.floor(Math.random() * validTops.length)];
    logs.push(`✅ Áo: Chọn **${selectedTop.name}**.`);

    // --- BƯỚC 2: CHỌN QUẦN (BOTTOM) ---
    let validBottoms = myWardrobe.filter(item => item.category === 'bottom' && isValidItem(item));

    // LOGIC DÁNG NGƯỜI
    if (bodyShape === 'inverted_triangle') {
        // Dáng tam giác ngược (Vai to) -> Cần quần ống rộng/loe để cân bằng
        const volumeBottoms = validBottoms.filter(b => 
            ['wide', 'tight_flare'].includes(b.fit) || 
            b.name.toLowerCase().includes('cargo')
        );
        if (volumeBottoms.length > 0) {
            validBottoms = volumeBottoms;
            logs.push("🔻 **Dáng Tam Giác Ngược:** Chọn quần ống rộng/loe để cân bằng vai.");
        }
    } else if (bodyShape === 'pear') {
        // Dáng quả lê -> Tránh quần quá bó/sáng màu
        const slimmingBottoms = validBottoms.filter(b => 
            ['straight', 'wide'].includes(b.fit) || 
            ['black', 'navy', 'grey'].includes(b.color)
        );
        if (slimmingBottoms.length > 0) {
            validBottoms = slimmingBottoms;
            logs.push("🍐 **Dáng Quả Lê:** Chọn quần tối màu/ống suông.");
        }
    }

    // Logic Hack dáng (Nấm lùn)
    if (height < 160) {
        const highWaistItems = validBottoms.filter(b => b.waist === 'high');
        if (highWaistItems.length > 0) {
            validBottoms = highWaistItems;
            logs.push("📏 **Nấm lùn:** Ưu tiên quần cạp cao.");
        }
    }

    // Logic Cân bằng Form (Áo rộng - Quần bó và ngược lại)
    let styledBottoms = [];
    if (selectedTop.fit === 'oversized') {
        styledBottoms = validBottoms.filter(b => ['tight', 'straight', 'tight_flare'].includes(b.fit));
        if (styledBottoms.length > 0) validBottoms = styledBottoms;
    } else if (selectedTop.fit === 'tight') {
        styledBottoms = validBottoms.filter(b => ['wide', 'straight'].includes(b.fit));
        if (styledBottoms.length > 0) validBottoms = styledBottoms;
    }

    // Fallback: Nếu lọc kỹ quá mà hết quần thì lấy lại danh sách gốc
    if (validBottoms.length === 0) {
        validBottoms = myWardrobe.filter(item => item.category === 'bottom' && isValidItem(item));
    }

    if (validBottoms.length === 0) {
        alert("Không tìm thấy QUẦN phù hợp! Hãy thử reset dữ liệu hoặc thêm quần mới.");
        return;
    }
    const selectedBottom = validBottoms[Math.floor(Math.random() * validBottoms.length)];
    logs.push(`✅ Quần: **${selectedBottom.name}**.`);

    // --- BƯỚC 3: CHỌN GIÀY (SHOES) ---
    let validShoes = myWardrobe.filter(item => item.category === 'shoes' && isValidItem(item));
    
    // Logic Sandwich (Màu giày trùng màu áo)
    let selectedShoe = null;
    const sandwichShoes = validShoes.filter(s => s.color.toLowerCase() === selectedTop.color.toLowerCase());
    
    if (sandwichShoes.length > 0) {
        selectedShoe = sandwichShoes[Math.floor(Math.random() * sandwichShoes.length)];
        logs.push("🎨 Quy tắc Sandwich: Giày trùng màu áo.");
    } else {
        // Nếu không có, chọn giày an toàn (Trắng/Đen)
        const safeShoes = validShoes.filter(s => ['white', 'black', 'grey'].includes(s.color.toLowerCase()));
        if (safeShoes.length > 0) {
            selectedShoe = safeShoes[Math.floor(Math.random() * safeShoes.length)];
        } else {
            // Chọn đại
            if (validShoes.length > 0) selectedShoe = validShoes[Math.floor(Math.random() * validShoes.length)];
        }
    }

    if (!selectedShoe) {
        alert("Không tìm thấy GIÀY phù hợp!");
        return;
    }

    // --- BƯỚC 4: HIỂN THỊ KẾT QUẢ ---
    const accessoryDiv = document.getElementById('accessorySuggestion');
    accessoryDiv.classList.add('hidden');
    accessoryDiv.innerHTML = '';
    
    if (faceShape === 'long') {
        accessoryDiv.classList.remove('hidden');
        if (gender === 'male') {
             accessoryDiv.innerHTML = '💡 <strong>Mẹo cho Nam mặt dài:</strong> Thử kiểu tóc mái phủ trán hoặc kính gọng vuông.';
        } else {
             accessoryDiv.innerHTML = '💡 <strong>Mẹo cho Nữ mặt dài:</strong> Kính gọng tròn, Hoa tai to hoặc Mũ Bucket.';
        }
    }

    document.getElementById('resTopImg').src = selectedTop.image;
    document.getElementById('resTopName').innerText = selectedTop.name;
    document.getElementById('resBottomImg').src = selectedBottom.image;
    document.getElementById('resBottomName').innerText = selectedBottom.name;
    document.getElementById('resShoeImg').src = selectedShoe.image;
    document.getElementById('resShoeName').innerText = selectedShoe.name;

    document.getElementById('explanation').innerHTML = logs.join('<br>');
    document.getElementById('resultArea').classList.remove('hidden');
    document.getElementById('resultArea').scrollIntoView({ behavior: 'smooth' });
}

// --- QUẢN LÝ TỦ ĐỒ ---

function renderWardrobe() {
    const grid = document.getElementById('wardrobeGrid');
    grid.innerHTML = '';

    myWardrobe.forEach((item, index) => {
        let genderLabel = '';
        if (item.gender === 'male') genderLabel = 'Nam';
        else if (item.gender === 'female') genderLabel = 'Nữ';
        else genderLabel = 'Nam và Nữ';

        const div = document.createElement('div');
        div.className = 'grid-item';
        div.innerHTML = `
            <button class="delete-btn" onclick="deleteItem(${index})">x</button>
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <span class="tag" style="background:#eee; font-size:12px; font-weight:bold; color:#555;">
                ${genderLabel}
            </span>
        `;
        grid.appendChild(div);
    });
}

function addNewItem() {
    const name = document.getElementById('newItemName').value;
    const category = document.getElementById('newItemCategory').value;
    const gender = document.getElementById('newItemGender').value;
    const season = document.getElementById('newItemSeason').value;
    const context = document.getElementById('newItemContext').value;
    const fit = document.getElementById('newItemFit').value;
    const color = document.getElementById('newItemColor').value;
    const img = document.getElementById('newItemImg').value;

    if (!name || !img) { 
        alert("Vui lòng nhập tên và link ảnh!"); 
        return; 
    }

    const newItem = { 
        id: Date.now(), category, name, image: img, color, fit, season, context, gender 
    };

    myWardrobe.push(newItem);
    saveToStorage();
    renderWardrobe();
    
    let genderText = (gender === 'male') ? 'Nam' : (gender === 'female') ? 'Nữ' : 'Nam & Nữ';
    alert(`Đã thêm: ${name}\n- Dành cho: ${genderText}\n- Mùa: ${season}\n- Hoàn cảnh: ${context}`);
    
    document.getElementById('newItemName').value = '';
    document.getElementById('newItemImg').value = '';
    document.getElementById('newItemColor').value = '';
}

function deleteItem(index) {
    if(confirm("Xóa món này?")) {
        myWardrobe.splice(index, 1);
        saveToStorage();
        renderWardrobe();
    }
}

function resetData() {
    if(confirm("Bạn có chắc muốn xóa hết tủ đồ hiện tại và quay về dữ liệu mẫu ban đầu không?")) {
        localStorage.removeItem('styleMateWardrobe'); 
        location.reload(); 
    }
}