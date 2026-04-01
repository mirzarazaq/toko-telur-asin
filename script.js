let cart = [];
let total = 0;
const phoneNumber = "6281234567890"; // GANTI DENGAN NOMOR WA KAMU

// 1. Ambil data dari JSON
fetch('produk.json')
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById('product-container');
        data.forEach(p => {
            const isSoldOut = p.stok <= 0;
            container.innerHTML += `
                <div class="bg-white rounded-2xl shadow-sm border p-4 overflow-hidden">
                    <img src="${p.gambar}" class="w-full h-40 object-cover rounded-xl mb-4 ${isSoldOut ? 'grayscale' : ''}">
                    <h3 class="font-bold text-lg">${p.nama}</h3>
                    <p class="text-gray-500 text-sm mb-4">${p.deskripsi}</p>
                    <div class="flex justify-between items-center">
                        <span class="font-bold text-cyan-600 text-lg">Rp ${p.harga.toLocaleString()}</span>
                        ${isSoldOut 
                            ? '<span class="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-bold">Habis</span>' 
                            : `<button onclick="addToCart('${p.nama}', ${p.harga})" class="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold">Beli</button>`
                        }
                    </div>
                </div>
            `;
        });
    });

// 2. Logika Keranjang
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('total-price').innerText = "Rp " + total.toLocaleString();
    document.getElementById('checkout-bar').classList.remove('hidden');
}

// 3. Kirim ke WA
function checkoutWA() {
    let summary = cart.reduce((acc, curr) => {
        acc[curr.name] = (acc[curr.name] || 0) + 1;
        return acc;
    }, {});

    let text = "Halo, saya mau beli telur asinnya dong!%0A%0A*Daftar Belanja:*%0A";
    for (let item in summary) {
        text += `- ${item} (${summary[item]}x)%0A`;
    }
    text += `%0A*Total:* Rp ${total.toLocaleString()}%0A%0AMohon info pembayarannya ya!`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
}