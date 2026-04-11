import Decision from '../models/Decision.js';

// 1. Récupérer tous les fournisseurs internationaux
export const getAllFournisseurs = async (req, res) => {
    try {
        const fournisseurs = await Decision.find({
            department: 'Achat',
            category: 'FournisseurInternational'
        }).sort({ createdAt: 1 });

        const normalized = fournisseurs.map(f => ({
            _id: f._id,
            ...f.details,
            department: f.department,
            category: f.category,
            status: f.status,
            createdAt: f.createdAt,
            updatedAt: f.updatedAt
        }));

        res.status(200).json(normalized);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des fournisseurs internationaux' });
    }
};

// 1.1 Récupérer tous les fournisseurs nationaux
export const getAllFournisseursNationaux = async (req, res) => {
    try {
        const fournisseurs = await Decision.find({
            department: 'Achat',
            category: 'FournisseurNational'
        }).sort({ createdAt: 1 });

        const normalized = fournisseurs.map(f => ({
            _id: f._id,
            ...f.details,
            department: f.department,
            category: f.category,
            status: f.status,
            createdAt: f.createdAt,
            updatedAt: f.updatedAt
        }));

        res.status(200).json(normalized);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des fournisseurs nationaux' });
    }
};

// 1.2 Récupérer tous les fournisseurs locaux
export const getAllFournisseursLocaux = async (req, res) => {
    try {
        const fournisseurs = await Decision.find({
            department: 'Achat',
            category: 'FournisseurLocal'
        }).sort({ createdAt: 1 });

        const normalized = fournisseurs.map(f => ({
            _id: f._id,
            ...f.details,
            department: f.department,
            category: f.category,
            status: f.status,
            createdAt: f.createdAt,
            updatedAt: f.updatedAt
        }));

        res.status(200).json(normalized);
    } catch (error) {
        res.status(500).json({ error: 'Erreur lors de la récupération des fournisseurs locaux' });
    }
};

// 2. Seeding - Insérer 10 fournisseurs de chaque type
export const seedFournisseurs = async (req, res) => {
    try {
        // Nettoyer avant de seed
        await Decision.deleteMany({
            department: 'Achat',
            category: { $in: ['FournisseurInternational', 'FournisseurNational', 'FournisseurLocal'] }
        });

        const internationalSuppliers = [
            {
                id: 'jean_pierre',
                name: 'Jean-Pierre Martin',
                pays: 'France',
                type: 'Haut de gamme',
                price: 32000,
                currency: '$',
                quality: 92,
                qualification: 'experimente',
                gender: 'homme',
                age: 52,
                image: '/images/supplier_jean_pierre.png',
                domaine: 'Électronique & Innovation'
            },
            {
                id: 'sofia_rossi',
                name: 'Sofia Rossi',
                pays: 'Italie',
                type: 'Haut de gamme',
                price: 28000,
                currency: '$',
                quality: 88,
                qualification: 'experimente',
                gender: 'femme',
                age: 44,
                image: '/images/supplier_sofia_rossi.png',
                domaine: 'Mode & Textile'
            },
            {
                id: 'carlos_mendez',
                name: 'Carlos Mendez',
                pays: 'Espagne',
                type: 'Moyen de gamme',
                price: 22000,
                currency: '$',
                quality: 75,
                qualification: 'experimente',
                gender: 'homme',
                age: 46,
                image: '/images/supplier_carlos_mendez.png',
                domaine: 'Agroalimentaire'
            },
            {
                id: 'emma_schmidt',
                name: 'Emma Schmidt',
                pays: 'Allemagne',
                type: 'Haut de gamme',
                price: 35000,
                currency: '$',
                quality: 95,
                qualification: 'experimente',
                gender: 'femme',
                age: 37,
                image: '/images/supplier_emma_schmidt.png',
                domaine: 'Ingénierie & Machines'
            },
            {
                id: 'hassan_rashid',
                name: 'Hassan Al-Rashid',
                pays: 'Émirats Arabes',
                type: 'Moyen de gamme',
                price: 19000,
                currency: '$',
                quality: 78,
                qualification: 'experimente',
                gender: 'homme',
                age: 53,
                image: '/images/supplier_hassan_al_rashid.png',
                domaine: 'Pétrochimie & Énergie'
            },
            {
                id: 'yuki_tanaka',
                name: 'Yuki Tanaka',
                pays: 'Japon',
                type: 'Haut de gamme',
                price: 40000,
                currency: '$',
                quality: 97,
                qualification: 'experimente',
                gender: 'homme',
                age: 41,
                image: '/images/supplier_yuki_tanaka.png',
                domaine: 'Technologies & Robotique'
            },
            {
                id: 'ching_kung',
                name: 'Ching Kung',
                pays: 'Chine',
                type: 'Bas de gamme',
                price: 12000,
                currency: '$',
                quality: 60,
                qualification: 'non-experimente',
                gender: 'homme',
                age: 32,
                image: 'https://randomuser.me/api/portraits/men/33.jpg',
                domaine: 'Accessoires & Composants'
            },
            {
                id: 'william_johnson',
                name: 'William Johnson',
                pays: 'États-Unis',
                type: 'Moyen de gamme',
                price: 25000,
                currency: '$',
                quality: 82,
                qualification: 'experimente',
                gender: 'homme',
                age: 49,
                image: 'https://randomuser.me/api/portraits/men/41.jpg',
                domaine: 'Logistique & Supply Chain'
            },
            {
                id: 'liu_wei',
                name: 'Liu Wei',
                pays: 'Chine',
                type: 'Bas de gamme',
                price: 10000,
                currency: '$',
                quality: 55,
                qualification: 'non-experimente',
                gender: 'homme',
                age: 38,
                image: 'https://randomuser.me/api/portraits/men/75.jpg',
                domaine: 'Électronique grand public'
            },
            {
                id: 'priya_sharma',
                name: 'Priya Sharma',
                pays: 'Inde',
                type: 'Moyen de gamme',
                price: 18000,
                currency: '$',
                quality: 72,
                qualification: 'non-experimente',
                gender: 'femme',
                age: 34,
                image: 'https://randomuser.me/api/portraits/women/72.jpg',
                domaine: 'Pharmaceutique & Chimie'
            }
        ];

        const nationalSuppliers = [
            {
                id: 'aymen_salhi', name: 'Aymen Salhi', pays: 'Tunisie', region: 'Grand Tunis', type: 'Haut de gamme',
                price: '15000 TND', quality: 90, qualification: 'experimente', gender: 'homme', age: 40,
                image: '/images/aymen.jpg', domaine: 'Textile & Tissus'
            },
            {
                id: 'mahdi_bakar', name: 'Mahdi Bakar', pays: 'Tunisie', region: 'Sfax', type: 'Moyen de gamme',
                price: '12000 TND', quality: 75, qualification: 'non-experimente', gender: 'homme', age: 32,
                image: '/images/mahdi.jpg', domaine: 'Agroalimentaire'
            },
            {
                id: 'salma_msekni', name: 'Salma Msekni', pays: 'Tunisie', region: 'Sousse', type: 'Bas de gamme',
                price: '8000 TND', quality: 50, qualification: 'experimente', gender: 'femme', age: 30,
                image: '/images/salma.jpg', domaine: 'Informatique & Tech'
            },
            {
                id: 'youssef_bouazizi', name: 'Youssef Bouazizi', pays: 'Tunisie', region: 'Bizerte', type: 'Haut de gamme',
                price: '18000 TND', quality: 95, qualification: 'experimente', gender: 'homme', age: 45,
                image: 'https://randomuser.me/api/portraits/men/11.jpg', domaine: 'Métallurgie'
            },
            {
                id: 'rym_trabelsi', name: 'Rym Trabelsi', pays: 'Tunisie', region: 'Nabeul', type: 'Moyen de gamme',
                price: '11000 TND', quality: 80, qualification: 'experimente', gender: 'femme', age: 38,
                image: 'https://randomuser.me/api/portraits/women/11.jpg', domaine: 'Agroalimentaire'
            },
            {
                id: 'nizar_ayed', name: 'Nizar Ayed', pays: 'Tunisie', region: 'Gabès', type: 'Bas de gamme',
                price: '7500 TND', quality: 55, qualification: 'non-experimente', gender: 'homme', age: 29,
                image: 'https://randomuser.me/api/portraits/men/12.jpg', domaine: 'Chimie & Engrais'
            },
            {
                id: 'olfa_jaziri', name: 'Olfa Jaziri', pays: 'Tunisie', region: 'Kairouan', type: 'Moyen de gamme',
                price: '10500 TND', quality: 78, qualification: 'experimente', gender: 'femme', age: 42,
                image: 'https://randomuser.me/api/portraits/women/12.jpg', domaine: 'Artisanat & Cuir'
            },
            {
                id: 'anis_khemiri', name: 'Anis Khemiri', pays: 'Tunisie', region: 'Monastir', type: 'Haut de gamme',
                price: '16500 TND', quality: 92, qualification: 'experimente', gender: 'homme', age: 50,
                image: 'https://randomuser.me/api/portraits/men/13.jpg', domaine: 'Textile technique'
            },
            {
                id: 'hela_chaouachi', name: 'Hela Chaouachi', pays: 'Tunisie', region: 'Zaghouan', type: 'Bas de gamme',
                price: '6000 TND', quality: 48, qualification: 'non-experimente', gender: 'femme', age: 27,
                image: 'https://randomuser.me/api/portraits/women/13.jpg', domaine: 'Conditionnement'
            },
            {
                id: 'karim_ben_ali', name: 'Karim Ben Ali', pays: 'Tunisie', region: 'Mahdia', type: 'Moyen de gamme',
                price: '13000 TND', quality: 85, qualification: 'experimente', gender: 'homme', age: 41,
                image: 'https://randomuser.me/api/portraits/men/14.jpg', domaine: 'Pêche & Aquaculture'
            }
        ];

        const localSuppliers = [
            {
                id: 'fatma_makni', name: 'Fatma Makni', pays: 'Tunisie', region: 'Local (Proche)', type: 'Haut de gamme',
                price: '8000 TND', quality: 98, qualification: 'experimente', gender: 'femme', age: 35,
                image: '/images/fatma.jpg', domaine: 'Fournitures de bureau'
            },
            {
                id: 'salah_feki', name: 'Salah Feki', pays: 'Tunisie', region: 'Local (Proche)', type: 'Bas de gamme',
                price: '4000 TND', quality: 45, qualification: 'non-experimente', gender: 'homme', age: 50,
                image: '/images/salah.jpg', domaine: 'Entretien & Nettoyage'
            },
            {
                id: 'ahmed_ghorbel', name: 'Ahmed Ghorbel', pays: 'Tunisie', region: 'Local (Proche)', type: 'Moyen de gamme',
                price: '6000 TND', quality: 75, qualification: 'experimente', gender: 'homme', age: 28,
                image: '/images/ahmed.png', domaine: 'Impression & Packaging'
            },
            {
                id: 'sonia_rekik', name: 'Sonia Rekik', pays: 'Tunisie', region: 'Local (Proche)', type: 'Haut de gamme',
                price: '9500 TND', quality: 95, qualification: 'experimente', gender: 'femme', age: 44,
                image: 'https://randomuser.me/api/portraits/women/21.jpg', domaine: 'Équipements de sécurité'
            },
            {
                id: 'ali_boujelbene', name: 'Ali Boujelbene', pays: 'Tunisie', region: 'Local (Proche)', type: 'Moyen de gamme',
                price: '5500 TND', quality: 82, qualification: 'experimente', gender: 'homme', age: 39,
                image: 'https://randomuser.me/api/portraits/men/21.jpg', domaine: 'Maintenance IT'
            },
            {
                id: 'imen_jarraya', name: 'Imen Jarraya', pays: 'Tunisie', region: 'Local (Proche)', type: 'Bas de gamme',
                price: '3500 TND', quality: 50, qualification: 'non-experimente', gender: 'femme', age: 26,
                image: 'https://randomuser.me/api/portraits/women/22.jpg', domaine: 'Services de restauration'
            },
            {
                id: 'walid_kammoun', name: 'Walid Kammoun', pays: 'Tunisie', region: 'Local (Proche)', type: 'Moyen de gamme',
                price: '6500 TND', quality: 78, qualification: 'experimente', gender: 'homme', age: 47,
                image: 'https://randomuser.me/api/portraits/men/22.jpg', domaine: 'Fournitures industrielles'
            },
            {
                id: 'mouna_zargouni', name: 'Mouna Zargouni', pays: 'Tunisie', region: 'Local (Proche)', type: 'Haut de gamme',
                price: '8800 TND', quality: 90, qualification: 'experimente', gender: 'femme', age: 33,
                image: 'https://randomuser.me/api/portraits/women/23.jpg', domaine: 'Consulting & Formation'
            },
            {
                id: 'khalil_sellami', name: 'Khalil Sellami', pays: 'Tunisie', region: 'Local (Proche)', type: 'Bas de gamme',
                price: '4200 TND', quality: 58, qualification: 'non-experimente', gender: 'homme', age: 31,
                image: 'https://randomuser.me/api/portraits/men/23.jpg', domaine: 'Transport de personnel'
            },
            {
                id: 'asma_gargouri', name: 'Asma Gargouri', pays: 'Tunisie', region: 'Local (Proche)', type: 'Moyen de gamme',
                price: '7000 TND', quality: 85, qualification: 'experimente', gender: 'femme', age: 40,
                image: 'https://randomuser.me/api/portraits/women/24.jpg', domaine: 'Publicité & Marketing'
            }
        ];

        const toInsert = [
            ...internationalSuppliers.map(s => ({
                department: 'Achat',
                category: 'FournisseurInternational',
                details: s,
                status: 'CONFIRMED'
            })),
            ...nationalSuppliers.map(s => ({
                department: 'Achat',
                category: 'FournisseurNational',
                details: s,
                status: 'CONFIRMED'
            })),
            ...localSuppliers.map(s => ({
                department: 'Achat',
                category: 'FournisseurLocal',
                details: s,
                status: 'CONFIRMED'
            }))
        ];

        await Decision.insertMany(toInsert);

        res.status(201).json({
            message: '✅ Fournisseurs (Inter, Natio, Locaux) insérés avec succès!',
            count: toInsert.length
        });
    } catch (error) {
        console.error('Error seeding fournisseurs:', error);
        res.status(500).json({ error: 'Erreur lors du seeding', details: error.message });
    }
};
