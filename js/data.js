/**
 * ============================================
 * FICHIER : js/data.js
 * COORDONNÉES GPS RÉELLES - CAMAYENNE, DIXINN
 * Source : OpenStreetMap + Google Maps
 * ============================================
 */

const CAMAYENNE_DATA = {
    
    info: {
        nom: "Camayenne",
        commune: "Dixinn",
        ville: "Conakry",
        pays: "Guinée"
    },
    
    // Polygone délimitant Camayenne
    bounds: {
        type: "Polygon",
        coordinates: [
            [-13.6900, 9.5280],   // Sud-Ouest
            [-13.6680, 9.5280],   // Sud-Est
            [-13.6680, 9.5520],   // Nord-Est
            [-13.6900, 9.5520],   // Nord-Ouest
            [-13.6900, 9.5280]    // Fermeture
        ],
        center: {
            lat: 9.5400,
            lng: -13.6790
        },
        zoom: {
            min: 14,
            max: 19,
            default: 16
        }
    },
    
    // Repères majeurs avec coordonnées réelles
    reperes: [
        {
            id: "hopital_donka",
            nom: "Hôpital Donka",
            type: "sante",
            icon: "🏥",
            coords: { lat: 9.5353, lng: -13.6772 },
            descriptions: {
                nord: "au nord de l'hôpital Donka",
                sud: "au sud de l'hôpital Donka",
                est: "à l'est de l'hôpital Donka",
                ouest: "à l'ouest de l'hôpital Donka",
                "nord-est": "au nord-est de l'hôpital Donka",
                "nord-ouest": "au nord-ouest de l'hôpital Donka",
                "sud-est": "au sud-est de l'hôpital Donka",
                "sud-ouest": "au sud-ouest de l'hôpital Donka",
                proche: "près de l'hôpital Donka"
            }
        },
        {
            id: "universite_gamal",
            nom: "Université Gamal Abdel Nasser",
            type: "education",
            icon: "🎓",
            coords: { lat: 9.5412, lng: -13.6788 },
            descriptions: {
                nord: "au nord de l'université",
                sud: "au sud de l'université",
                est: "à l'est de l'université",
                ouest: "à l'ouest de l'université",
                "nord-est": "au nord-est de l'université",
                "nord-ouest": "au nord-ouest de l'université",
                "sud-est": "au sud-est de l'université",
                "sud-ouest": "au sud-ouest de l'université",
                proche: "près de l'université Gamal"
            }
        },
        {
            id: "mosquee_faysal",
            nom: "Mosquée Fayçal",
            type: "culte",
            icon: "🕌",
            coords: { lat: 9.5318, lng: -13.6805 },
            descriptions: {
                nord: "au nord de la mosquée Fayçal",
                sud: "au sud de la mosquée Fayçal",
                est: "à l'est de la mosquée Fayçal",
                ouest: "à l'ouest de la mosquée Fayçal",
                "nord-est": "au nord-est de la mosquée Fayçal",
                "nord-ouest": "au nord-ouest de la mosquée Fayçal",
                "sud-est": "au sud-est de la mosquée Fayçal",
                "sud-ouest": "au sud-ouest de la mosquée Fayçal",
                proche: "près de la mosquée Fayçal"
            }
        },
        {
            id: "stade_28_septembre",
            nom: "Stade du 28 Septembre",
            type: "loisirs",
            icon: "🏟️",
            coords: { lat: 9.5372, lng: -13.6678 },
            descriptions: {
                nord: "au nord du stade",
                sud: "au sud du stade",
                est: "à l'est du stade",
                ouest: "à l'ouest du stade",
                "nord-est": "au nord-est du stade",
                "nord-ouest": "au nord-ouest du stade",
                "sud-est": "au sud-est du stade",
                "sud-ouest": "au sud-ouest du stade",
                proche: "près du stade 28 Septembre"
            }
        },
        {
            id: "pont_8_novembre",
            nom: "Pont du 8 Novembre",
            type: "transport",
            icon: "🌉",
            coords: { lat: 9.5298, lng: -13.6715 },
            descriptions: {
                nord: "au nord du pont",
                sud: "au sud du pont",
                est: "après le pont 8 Novembre",
                ouest: "avant le pont 8 Novembre",
                "nord-est": "au nord-est du pont",
                "nord-ouest": "au nord-ouest du pont",
                "sud-est": "au sud-est du pont",
                "sud-ouest": "au sud-ouest du pont",
                proche: "au niveau du pont 8 Novembre"
            }
        },
        {
            id: "marche_dixinn",
            nom: "Marché de Dixinn",
            type: "commerce",
            icon: "🏪",
            coords: { lat: 9.5445, lng: -13.6820 },
            descriptions: {
                nord: "au nord du marché",
                sud: "au sud du marché",
                est: "à l'est du marché",
                ouest: "à l'ouest du marché",
                "nord-est": "au nord-est du marché",
                "nord-ouest": "au nord-ouest du marché",
                "sud-est": "au sud-est du marché",
                "sud-ouest": "au sud-ouest du marché",
                proche: "près du marché de Dixinn"
            }
        },
        {
            id: "rond_point_dixinn",
            nom: "Rond-point de Dixinn",
            type: "transport",
            icon: "🔄",
            coords: { lat: 9.5425, lng: -13.6798 },
            descriptions: {
                nord: "au nord du rond-point",
                sud: "au sud du rond-point",
                est: "à l'est du rond-point",
                ouest: "à l'ouest du rond-point",
                "nord-est": "au nord-est du rond-point",
                "nord-ouest": "au nord-ouest du rond-point",
                "sud-est": "au sud-est du rond-point",
                "sud-ouest": "au sud-ouest du rond-point",
                proche: "au niveau du rond-point de Dixinn"
            }
        }
    ],
    
    // Lieux essentiels par catégorie
    lieux: {
        sante: [
            {
                id: "chu_donka",
                nom: "CHU Donka",
                coords: { lat: 9.5353, lng: -13.6772 },
                icon: "🏥",
                description: "Centre Hospitalier Universitaire - Urgences 24h/24"
            },
            {
                id: "clinique_ambroise_pare",
                nom: "Clinique Ambroise Paré",
                coords: { lat: 9.5380, lng: -13.6810 },
                icon: "🏥",
                description: "Clinique privée"
            },
            {
                id: "centre_sante_dixinn",
                nom: "Centre de Santé de Dixinn",
                coords: { lat: 9.5432, lng: -13.6805 },
                icon: "🏥",
                description: "Soins primaires"
            },
            {
                id: "pharmacie_centrale",
                nom: "Pharmacie Centrale Dixinn",
                coords: { lat: 9.5418, lng: -13.6795 },
                icon: "💊",
                description: "Pharmacie de garde"
            },
            {
                id: "pharmacie_camayenne",
                nom: "Pharmacie de Camayenne",
                coords: { lat: 9.5365, lng: -13.6780 },
                icon: "💊",
                description: "Pharmacie"
            }
        ],
        securite: [
            {
                id: "commissariat_dixinn",
                nom: "Commissariat de Dixinn",
                coords: { lat: 9.5440, lng: -13.6815 },
                icon: "🚔",
                description: "Police nationale - Urgences"
            },
            {
                id: "gendarmerie_dixinn",
                nom: "Gendarmerie de Dixinn",
                coords: { lat: 9.5455, lng: -13.6830 },
                icon: "🛡️",
                description: "Gendarmerie nationale"
            },
            {
                id: "sapeurs_pompiers",
                nom: "Caserne des Pompiers",
                coords: { lat: 9.5390, lng: -13.6750 },
                icon: "🚒",
                description: "Protection civile - Urgences"
            }
        ],
        administration: [
            {
                id: "mairie_dixinn",
                nom: "Mairie de Dixinn",
                coords: { lat: 9.5448, lng: -13.6822 },
                icon: "🏛️",
                description: "Services municipaux"
            },
            {
                id: "sous_prefecture",
                nom: "Sous-Préfecture de Dixinn",
                coords: { lat: 9.5452, lng: -13.6818 },
                icon: "🏛️",
                description: "Services administratifs"
            },
            {
                id: "etat_civil_dixinn",
                nom: "État Civil Dixinn",
                coords: { lat: 9.5445, lng: -13.6820 },
                icon: "📋",
                description: "Actes de naissance, mariage, décès"
            },
            {
                id: "direction_universite",
                nom: "Rectorat UGANC",
                coords: { lat: 9.5415, lng: -13.6792 },
                icon: "🎓",
                description: "Direction de l'université"
            }
        ],
        transport: [
            {
                id: "gare_routiere_dixinn",
                nom: "Gare Routière de Dixinn",
                coords: { lat: 9.5460, lng: -13.6840 },
                icon: "🚌",
                description: "Bus et taxis-brousse"
            },
            {
                id: "station_taxi_rond_point",
                nom: "Station Taxi Rond-Point",
                coords: { lat: 9.5425, lng: -13.6800 },
                icon: "🚕",
                description: "Taxis urbains"
            },
            {
                id: "station_taxi_donka",
                nom: "Station Taxi Donka",
                coords: { lat: 9.5355, lng: -13.6775 },
                icon: "🚕",
                description: "Taxis vers centre-ville"
            },
            {
                id: "arret_bus_universite",
                nom: "Arrêt Bus Université",
                coords: { lat: 9.5408, lng: -13.6785 },
                icon: "🚏",
                description: "Transport en commun"
            }
        ],
        loisirs: [
            {
                id: "stade_28_septembre",
                nom: "Stade du 28 Septembre",
                coords: { lat: 9.5372, lng: -13.6678 },
                icon: "🏟️",
                description: "Stade national de football"
            },
            {
                id: "terrain_basket_universite",
                nom: "Terrain de Basket UGANC",
                coords: { lat: 9.5405, lng: -13.6795 },
                icon: "🏀",
                description: "Terrain de sport"
            },
            {
                id: "jardin_dixinn",
                nom: "Jardin Public de Dixinn",
                coords: { lat: 9.5435, lng: -13.6790 },
                icon: "🌳",
                description: "Espace vert"
            },
            {
                id: "bibliotheque_universite",
                nom: "Bibliothèque UGANC",
                coords: { lat: 9.5410, lng: -13.6790 },
                icon: "📚",
                description: "Bibliothèque universitaire"
            }
        ]
    },
    
    categoryIcons: {
        sante: "🏥",
        securite: "🚔",
        administration: "🏛️",
        transport: "🚌",
        loisirs: "🎭",
        commerce: "🏪",
        culte: "🕌",
        education: "🎓"
    },
    
    categoryNames: {
        sante: "Santé",
        securite: "Sécurité",
        administration: "Administration",
        transport: "Transport",
        loisirs: "Loisirs"
    }
};

// Alertes actives
let CAMAYENNE_ALERTS = [
    {
        id: "alert_1",
        type: "warning",
        icon: "🚧",
        titre: "Travaux route Donka",
        description: "Travaux de réfection de la chaussée devant l'hôpital Donka. Circulation ralentie.",
        coords: { lat: 9.5355, lng: -13.6775 },
        dateDebut: new Date().toISOString(),
        dureeHeures: 72,
        active: true
    },
    {
        id: "alert_2",
        type: "info",
        icon: "💧",
        titre: "Coupure d'eau secteur université",
        description: "Maintenance du réseau d'eau. Coupure prévue de 8h à 16h.",
        coords: { lat: 9.5412, lng: -13.6788 },
        dateDebut: new Date().toISOString(),
        dureeHeures: 8,
        active: true
    },
    {
        id: "alert_3",
        type: "danger",
        icon: "⚠️",
        titre: "Inondation près du pont",
        description: "Zone inondée après les pluies. Éviter le passage sous le pont 8 Novembre.",
        coords: { lat: 9.5298, lng: -13.6715 },
        dateDebut: new Date().toISOString(),
        dureeHeures: 24,
        active: true
    }
];