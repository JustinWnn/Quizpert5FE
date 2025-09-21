const tahunInput = document.getElementById('tahun');
        const hargaInput = document.getElementById('harga');
        const premiumDisplay = document.getElementById('premium-price');
        const checkoutLink = document.getElementById('checkout-link');

        let currentPremium = 0;

        function calculatePremium() {
            const tahun = parseInt(tahunInput.value);
            const harga = parseInt(hargaInput.value);
            
            if (!tahun || !harga || harga <= 0) {
                premiumDisplay.textContent = 'Rp 0';
                currentPremium = 0;
                return;
            }

            const tahunSekarang = new Date().getFullYear();
            const umurMobil = tahunSekarang - tahun;
            let premi = 0;

            if (umurMobil >= 0 && umurMobil <= 3) {
                premi = 0.025 * harga;
            } else if (umurMobil > 3 && umurMobil <= 5) {
                if (harga <= 200000000) {
                    premi = 0.04 * harga;
                } else {
                    premi = 0.03 * harga;
                }
            } else if (umurMobil > 5) {
                premi = 0.05 * harga;
            }
            
            currentPremium = premi;
            premiumDisplay.textContent = 'Rp ' + premi.toLocaleString('id-ID');
        }

        tahunInput.addEventListener('input', calculatePremium);
        hargaInput.addEventListener('input', calculatePremium);

        checkoutLink.addEventListener('click', function(event) {
            event.preventDefault(); 
            
            if (currentPremium <= 0) {
                alert('Silakan isi harga dan tahun mobil untuk menghitung premi.');
                return;
            }

            window.location.href = `/html/bayar.html?premium=${currentPremium}`;
        });