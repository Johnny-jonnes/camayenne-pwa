/**
 * MODULE PARTAGE
 * Gestion du partage de position
 */

const ShareModule = (function() {
    'use strict';
    
    let modal = null;
    let shareTextElement = null;
    let currentShareData = null;
    
    /**
     * Initialise le module
     */
    function initialiser() {
        modal = document.getElementById('share-modal');
        shareTextElement = document.getElementById('share-text');
        
        // Boutons de partage
        document.getElementById('share-whatsapp')?.addEventListener('click', partagerWhatsApp);
        document.getElementById('share-copy')?.addEventListener('click', copierPressePapier);
        document.getElementById('share-native')?.addEventListener('click', partagerNatif);
        
        // Fermeture du modal
        document.getElementById('close-modal')?.addEventListener('click', fermerModal);
        modal?.addEventListener('click', (e) => {
            if (e.target === modal) fermerModal();
        });
    }
    
    /**
     * Ouvre le modal de partage
     */
    function ouvrirPartage() {
        const position = GeoModule.getDernierePosition();
        if (!position) {
            alert('Position non disponible');
            return;
        }
        
        const adresse = GeoModule.genererAdresseHumaine(position.lat, position.lng);
        
        if (!adresse.valide) {
            alert(adresse.message);
            return;
        }
        
        // Préparer les données de partage
        const lienMaps = `https://www.google.com/maps?q=${position.lat},${position.lng}`;
        
        currentShareData = {
            texte: adresse.messageComplet || adresse.message,
            texteComplet: `${adresse.messageComplet || adresse.message}\n\n📍 Voir sur la carte : ${lienMaps}`,
            lien: lienMaps,
            coords: position
        };
        
        // Afficher dans le modal
        if (shareTextElement) {
            shareTextElement.textContent = currentShareData.texte;
        }
        
        // Vérifier si Web Share API est disponible
        const nativeBtn = document.getElementById('share-native');
        if (nativeBtn) {
            nativeBtn.style.display = navigator.share ? 'flex' : 'none';
        }
        
        // Ouvrir le modal
        modal?.classList.remove('hidden');
    }
    
    /**
     * Ferme le modal
     */
    function fermerModal() {
        modal?.classList.add('hidden');
    }
    
    /**
     * Partage via WhatsApp
     */
    function partagerWhatsApp() {
        if (!currentShareData) return;
        
        const texte = encodeURIComponent(currentShareData.texteComplet);
        const url = `https://wa.me/?text=${texte}`;
        
        window.open(url, '_blank');
        fermerModal();
    }
    
    /**
     * Copie dans le presse-papier
     */
    async function copierPressePapier() {
        if (!currentShareData) return;
        
        try {
            await navigator.clipboard.writeText(currentShareData.texteComplet);
            
            // Feedback visuel
            const btn = document.getElementById('share-copy');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<span>✅</span> Copié !';
            btn.style.background = '#4ade80';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 2000);
            
        } catch (err) {
            // Fallback pour anciens navigateurs
            const textArea = document.createElement('textarea');
            textArea.value = currentShareData.texteComplet;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            alert('Position copiée !');
        }
    }
    
    /**
     * Partage natif (Web Share API)
     */
    async function partagerNatif() {
        if (!currentShareData || !navigator.share) return;
        
        try {
            await navigator.share({
                title: 'Ma position à Camayenne',
                text: currentShareData.texte,
                url: currentShareData.lien
            });
            fermerModal();
        } catch (err) {
            if (err.name !== 'AbortError') {
                console.error('Erreur de partage:', err);
            }
        }
    }
    
    // API publique
    return {
        initialiser,
        ouvrirPartage,
        fermerModal
    };
})();