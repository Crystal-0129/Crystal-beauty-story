// Datos de productos (estructura preparada para base de datos)
const PRODUCTS = [
    // Promociones
    {
        id: 1,
        name: 'Kit Luminosidad Premium',
        code: 'KIT-001',
        category: 'promociones',
        price: 45.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%2280%22 r=%2230%22 fill=%22%23C8A882%22/%3E%3Crect x=%2280%22 y=%22120%22 width=%2240%22 height=%2260%22 fill=%22%23D4A5A5%22 rx=%225%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%2280%22 r=%2235%22 fill=%22%23D4A5A5%22/%3E%3Cpath d=%22M 80 150 Q 100 170 120 150%22 stroke=%22%23C8A882%22 stroke-width=%222%22 fill=%22none%22/%3E%3C/svg%3E'
        ],
        description: 'Kit completo para potenciar la luminosidad natural de tu piel con 3 productos premium.',
        stock: 15,
        discount: '20%'
    },
    {
        id: 2,
        name: 'Pack Belleza Completa',
        code: 'KIT-002',
        category: 'promociones',
        price: 89.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2250%22 y=%2250%22 width=%2230%22 height=%2260%22 fill=%22%23D4A5A5%22 rx=%223%22/%3E%3Crect x=%2290%22 y=%2240%22 width=%2230%22 height=%2270%22 fill=%22%23C8A882%22 rx=%223%22/%3E%3Crect x=%22130%22 y=%2255%22 width=%2230%22 height=%2255%22 fill=%22%23B8858C%22 rx=%223%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Cpolygon points=%22100,50 140,150 60,150%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%2290%22 r=%228%22 fill=%22%23C8A882%22/%3E%3C/svg%3E'
        ],
        description: 'Pack de 5 productos esenciales para tu rutina de belleza diaria.',
        stock: 8,
        discount: '15%'
    },
    // Kits
    {
        id: 3,
        name: 'Kit Hidratación Facial',
        code: 'KIT-FAC-001',
        category: 'kits',
        price: 34.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2240%22 fill=%22%23D4A5A5%22/%3E%3Cpath d=%22M 80 90 Q 100 110 120 90%22 stroke=%22%23ffffff%22 stroke-width=%222%22 fill=%22none%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2260%22 y=%2260%22 width=%2280%22 height=%2280%22 fill=%22%23D4A5A5%22 rx=%2210%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2220%22 fill=%22%23ffffff%22 opacity=%220.5%22/%3E%3C/svg%3E'
        ],
        description: 'Kit de 3 productos para hidratación profunda del rostro.',
        stock: 12,
        discount: null
    },
    {
        id: 4,
        name: 'Kit Spa en Casa',
        code: 'KIT-SPA-001',
        category: 'kits',
        price: 52.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%2260%22 cy=%2270%22 r=%2220%22 fill=%22%23C8A882%22/%3E%3Ccircle cx=%22140%22 cy=%2270%22 r=%2220%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%22130%22 r=%2220%22 fill=%22%23B8858C%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Cpath d=%22M 40 100 Q 100 60 160 100 Q 100 140 40 100%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2215%22 fill=%22%23ffffff%22/%3E%3C/svg%3E'
        ],
        description: 'Pack SPA con tratamiento completo para relajación en casa.',
        stock: 20,
        discount: null
    },
    // Perfumes Mujer
    {
        id: 5,
        name: 'Fragancia Floral Eden',
        code: 'PERF-001',
        category: 'perfumes-mujer',
        price: 72.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2770%22 y=%2240%22 width=%2260%22 height=%2280%22 fill=%22%23D4A5A5%22 rx=%225%22/%3E%3Crect x=%2780%22 y=%2720%22 width=%2240%22 height=%2220%22 fill=%22%23C8A882%22 rx=%223%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Cpath d=%22M 70 60 Q 100 40 130 60 L 120 140 Q 100 150 80 140 Z%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%2250%22 r=%2210%22 fill=%22%23C8A882%22/%3E%3C/svg%3E'
        ],
        description: 'Perfume con notas florales de loto blanco, jazmín y almizcares.',
        stock: 25,
        discount: null
    },
    {
        id: 6,
        name: 'Perfume Sensual Midnight',
        code: 'PERF-002',
        category: 'perfumes-mujer',
        price: 85.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%232B2B2B%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2770%22 y=%2240%22 width=%2760%22 height=%2280%22 fill=%22%23D4A5A5%22 rx=%225%22/%3E%3Crect x=%2780%22 y=%2720%22 width=%2240%22 height=%2720%22 fill=%22%23C8A882%22 rx=%223%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%232B2B2B%22 width=%22200%22 height=%22200%22/%3E%3Cpath d=%22M 100 50 L 140 120 L 110 140 L 70 140 L 40 120 Z%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%2280%22 r=%2215%22 fill=%22%23C8A882%22/%3E%3C/svg%3E'
        ],
        description: 'Perfume sofisticado con ámbar, almizcares y madera de sándalo.',
        stock: 18,
        discount: '10%'
    },
    // Maquillaje
    {
        id: 7,
        name: 'Base Perfecta Mate',
        code: 'MAQ-001',
        category: 'maquillaje',
        price: 28.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2250%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2240%22 fill=%22%23E8D5C4%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2750%22 y=%2750%22 width=%22100%22 height=%22100%22 fill=%22%23D4A5A5%22 rx=%2710%22/%3E%3C/svg%3E'
        ],
        description: 'Base de larga duración con efecto mate, cobertura total.',
        stock: 30,
        discount: null
    },
    {
        id: 8,
        name: 'Brillo Labial Cristal',
        code: 'MAQ-002',
        category: 'maquillaje',
        price: 15.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22120%22 r=%2230%22 fill=%22%23D4A5A5%22/%3E%3Cpath d=%22M 85 110 Q 100 95 115 110%22 stroke=%22%23ffffff%22 stroke-width=%221%22 fill=%22none%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2235%22 fill=%22%23D4A5A5%22/%3E%3Cpolygon points=%22100,75 115,110 85,110%22 fill=%22%23ffffff%22 opacity=%220.6%22/%3E%3C/svg%3E'
        ],
        description: 'Brillo labial con efecto espejo, acabado cristalino.',
        stock: 40,
        discount: null
    },
    // Cuidado Personal
    {
        id: 9,
        name: 'Jabón Artesanal Rosa',
        code: 'CUP-001',
        category: 'cuidado-personal',
        price: 12.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2750%22 y=%2750%22 width=%22100%22 height=%22100%22 fill=%22%23D4A5A5%22 rx=%2715%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2750%22 y=%2750%22 width=%22100%22 height=%22100%22 fill=%22%23D4A5A5%22 rx=%2710%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2220%22 fill=%22%23ffffff%22 opacity=%220.3%22/%3E%3C/svg%3E'
        ],
        description: 'Jabón artesanal natural con pétalos de rosa y aceite de coco.',
        stock: 50,
        discount: null
    },
    {
        id: 10,
        name: 'Desodorante Natural',
        code: 'CUP-002',
        category: 'cuidado-personal',
        price: 14.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2770%22 y=%2240%22 width=%2760%22 height=%22120%22 fill=%22%23D4A5A5%22 rx=%2210%22/%3E%3Ccircle cx=%22100%22 cy=%2750%22 r=%2225%22 fill=%22%23C8A882%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2770%22 y=%2750%22 width=%2760%22 height=%22100%22 fill=%22%23D4A5A5%22 rx=%225%22/%3E%3C/svg%3E'
        ],
        description: 'Desodorante natural sin aluminio, con ingredientes orgánicos.',
        stock: 35,
        discount: null
    },
    // Tratamiento Facial
    {
        id: 11,
        name: 'Sérum Vitamina C',
        code: 'TRA-001',
        category: 'tratamiento-facial',
        price: 49.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23FFF8E7%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2770%22 y=%2240%22 width=%2760%22 height=%22110%22 fill=%22%23C8A882%22 rx=%225%22/%3E%3Crect x=%2780%22 y=%2725%22 width=%2740%22 height=%2720%22 fill=%22%23D4A5A5%22 rx=%223%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23FFF8E7%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%2290%22 r=%2235%22 fill=%22%23C8A882%22/%3E%3Cpath d=%22M 80 85 L 120 85 L 110 110 L 90 110 Z%22 fill=%22%23ffffff%22 opacity=%220.4%22/%3E%3C/svg%3E'
        ],
        description: 'Sérum concentrado de vitamina C para iluminar y antioxidante.',
        stock: 22,
        discount: null
    },
    {
        id: 12,
        name: 'Mascarilla Arcilla Rosa',
        code: 'TRA-002',
        category: 'tratamiento-facial',
        price: 24.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2765%22 y=%2760%22 width=%2770%22 height=%2270%22 fill=%22%23D4A5A5%22 rx=%2710%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Cpath d=%22M 60 60 Q 100 100 140 60 Q 140 140 100 160 Q 60 140 60 60%22 fill=%22%23D4A5A5%22/%3E%3C/svg%3E'
        ],
        description: 'Mascarilla de arcilla rosa para purificar y calmar la piel.',
        stock: 28,
        discount: '10%'
    },
    // Protección Solar
    {
        id: 13,
        name: 'Protector Solar SPF 50',
        code: 'SOL-001',
        category: 'proteccion-solar',
        price: 32.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23FFF8E7%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%2280%22 r=%2235%22 fill=%22%23C8A882%22/%3E%3Crect x=%2760%22 y=%22120%22 width=%2780%22 height=%2760%22 fill=%22%23D4A5A5%22 rx=%2710%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23FFF8E7%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2760%22 y=%2760%22 width=%2280%22 height=%2280%22 fill=%22%23D4A5A5%22 rx=%2710%22/%3E%3Cpath d=%22M 85 85 L 115 85 L 115 115 L 85 115 Z%22 fill=%22%23ffffff%22 opacity=%220.5%22/%3E%3C/svg%3E'
        ],
        description: 'Protector solar ligero con SPF 50, ideal para rostro diario.',
        stock: 44,
        discount: null
    },
    {
        id: 14,
        name: 'Bloqueador Solar Mineral',
        code: 'SOL-002',
        category: 'proteccion-solar',
        price: 38.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2765%22 y=%2745%22 width=%2770%22 height=%22110%22 fill=%22%23D4A5A5%22 rx=%225%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Cpolygon points=%22100,50 150,150 50,150%22 fill=%22%23D4A5A5%22/%3E%3C/svg%3E'
        ],
        description: 'Bloqueador solar mineral con óxido de zinc para piel sensible.',
        stock: 32,
        discount: null
    },
    // Bebés y Niños
    {
        id: 15,
        name: 'Jabón Suave Bebé',
        code: 'BEB-001',
        category: 'bebes-ninos',
        price: 11.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8F8F5%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2245%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%2285%22 cy=%2280%22 r=%228%22 fill=%22%23ffffff%22/%3E%3Ccircle cx=%22115%22 cy=%2280%22 r=%228%22 fill=%22%23ffffff%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23FFF0F5%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2760%22 y=%2760%22 width=%2280%22 height=%2780%22 fill=%22%23D4A5A5%22 rx=%2710%22/%3E%3C/svg%3E'
        ],
        description: 'Jabón suave dermatológicamente probado para piel de bebé.',
        stock: 55,
        discount: null
    },
    {
        id: 16,
        name: 'Crema Pañal Protectora',
        code: 'BEB-002',
        category: 'bebes-ninos',
        price: 16.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8F8F5%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2240%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2230%22 fill=%22%23E8D5C4%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23FFF0F5%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2765%22 y=%2750%22 width=%2770%22 height=%22100%22 fill=%22%23D4A5A5%22 rx=%2710%22/%3E%3C/svg%3E'
        ],
        description: 'Crema protectora contra dermatitis del pañal con óxido de zinc.',
        stock: 40,
        discount: '5%'
    },
    // Joyas
    {
        id: 17,
        name: 'Pulsera Dorada',
        code: 'JOY-001',
        category: 'joyas',
        price: 42.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2250%22 fill=%22%23C8A882%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2240%22 fill=%22%23FFF8E7%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2230%22 fill=%22%23C8A882%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Cpath d=%22M 50 100 Q 100 60 150 100 Q 100 140 50 100%22 fill=%22%23C8A882%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2210%22 fill=%22%23ffffff%22/%3E%3C/svg%3E'
        ],
        description: 'Pulsera dorada con diseño elegante y cristales brillantes.',
        stock: 18,
        discount: null
    },
    {
        id: 18,
        name: 'Collar Plata Elegante',
        code: 'JOY-002',
        category: 'joyas',
        price: 54.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Cpath d=%22M 60 80 Q 100 120 140 80%22 stroke=%22%23D4A5A5%22 stroke-width=%225%22 fill=%22none%22/%3E%3Ccircle cx=%22100%22 cy=%22110%22 r=%2212%22 fill=%22%23D4A5A5%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Cpath d=%22M 50 100 L 100 50 L 150 100 L 100 150 Z%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%228%22 fill=%22%23ffffff%22/%3E%3C/svg%3E'
        ],
        description: 'Collar de plata con colgante de cristal swarovski.',
        stock: 14,
        discount: '15%'
    },
    // Mundo Hombre
    {
        id: 19,
        name: 'Aftershave Premium',
        code: 'HOM-001',
        category: 'mundo-hombre',
        price: 38.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%232B2B2B%22 width=%22200%22 height=%22200%22/%3E%3Crect x=%2765%22 y=%2240%22 width=%2770%22 height=%22110%22 fill=%22%23D4A5A5%22 rx=%225%22/%3E%3Crect x=%2780%22 y=%2725%22 width=%2740%22 height=%2720%22 fill=%22%23C8A882%22 rx=%222%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%232B2B2B%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%2290%22 r=%2235%22 fill=%22%23D4A5A5%22/%3E%3Cpath d=%22M 85 85 L 115 85 L 115 105 L 85 105 Z%22 fill=%22%23C8A882%22/%3E%3C/svg%3E'
        ],
        description: 'Aftershave fresco con aroma a cedro y bergamota.',
        stock: 26,
        discount: null
    },
    {
        id: 20,
        name: 'Gel Cabello Fuerte',
        code: 'HOM-002',
        category: 'mundo-hombre',
        price: 19.99,
        images: [
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23F5D7E0%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2245%22 fill=%22%23D4A5A5%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2735%22 fill=%22%23C8A882%22/%3E%3C/svg%3E',
            'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23E8D5C4%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2240%22 fill=%22%23D4A5A5%22/%3E%3C/svg%3E'
        ],
        description: 'Gel para cabello con fijación fuerte y brillo natural.',
        stock: 33,
        discount: null
    }
];

// Estado de la aplicación
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = null;
let searchTerm = '';

// Elementos del DOM
const productsContainer = document.getElementById('productsContainer');
const cartToggle = document.getElementById('cartToggle');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const searchToggle = document.getElementById('searchToggle');
const searchContainer = document.getElementById('searchContainer');
const searchInput = document.getElementById('searchInput');
const categoryCards = document.querySelectorAll('.category-card');
const cartCount = document.getElementById('cartCount');
const navCartBadge = document.getElementById('navCartBadge');
const whatsappBtn = document.getElementById('whatsappBtn');
const clearCartBtn = document.getElementById('clearCartBtn');
const activeFilter = document.getElementById('activeFilter');
const navItems = document.querySelectorAll('.nav-item');
const notificationEl = document.getElementById('notification');

// Eventos
cartToggle.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartModal);
searchToggle.addEventListener('click', toggleSearch);
searchInput.addEventListener('input', handleSearch);
whatsappBtn.addEventListener('click', sendWhatsApp);
clearCartBtn.addEventListener('click', clearCart);

// Cerrar carrito al hacer clic en el fondo
cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        closeCartModal();
    }
});

// Eventos de categorías
categoryCards.forEach(card => {
    card.addEventListener('click', filterByCategory);
});

// Eventos del menú inferior
navItems.forEach(item => {
    item.addEventListener('click', handleNavigation);
});

// Inicialización
initializeApp();

function initializeApp() {
    renderProducts(PRODUCTS);
    updateCartUI();
}

function renderProducts(productsToShow = PRODUCTS) {
    productsContainer.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">No se encontraron productos</p>';
        return;
    }
    
    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const stockStatus = product.stock > 0 ? `${product.stock} en stock` : 'Agotado';
    const stockClass = product.stock === 0 ? 'out' : '';
    
    card.innerHTML = `
        <div class="product-images">
            <img src="${product.images[0]}" alt="${product.name}" class="product-image active">
            <img src="${product.images[1]}" alt="${product.name} - Imagen 2" class="product-image hidden">
            <div class="image-counter">1/2</div>
        </div>
        <div class="product-info">
            <div class="product-category">${getCategoryLabel(product.category)}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-code">Código: ${product.code}</div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <div class="product-stock ${stockClass}">${stockStatus}</div>
            <div class="product-actions">
                <div class="qty-control">
                    <button class="qty-btn">−</button>
                    <input type="number" class="qty-input" value="1" min="1">
                    <button class="qty-btn">+</button>
                </div>
                <button class="add-to-cart-btn" ${product.stock === 0 ? 'disabled' : ''}>
                    Agregar
                </button>
            </div>
        </div>
    `;
    
    // Cambiar imagen al hacer clic
    const images = card.querySelectorAll('.product-image');
    const counter = card.querySelector('.image-counter');
    let currentImage = 0;
    
    card.addEventListener('click', (e) => {
        if (e.target.classList.contains('qty-btn') ||
            e.target.classList.contains('qty-input') ||
            e.target.classList.contains('add-to-cart-btn')) {
            return;
        }
        // Cambiar imagen al hacer clic en la imagen
        if (e.target.classList.contains('product-image') || 
            e.target.classList.contains('image-counter')) {
            currentImage = currentImage === 0 ? 1 : 0;
            images.forEach((img, idx) => {
                img.classList.toggle('hidden', idx !== currentImage);
            });
            counter.textContent = `${currentImage + 1}/2`;
        }
    });
    
    // Eventos de cantidad
    const qtyInput = card.querySelector('.qty-input');
    const qtyBtns = card.querySelectorAll('.qty-btn');
    
    qtyBtns[0].addEventListener('click', (e) => {
        e.stopPropagation();
        qtyInput.value = Math.max(1, qtyInput.value - 1);
    });
    
    qtyBtns[1].addEventListener('click', (e) => {
        e.stopPropagation();
        qtyInput.value = parseInt(qtyInput.value) + 1;
    });
    
    // Botón agregar al carrito
    const addBtn = card.querySelector('.add-to-cart-btn');
    addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const quantity = parseInt(qtyInput.value);
        addToCart(product, quantity);
        qtyInput.value = 1;
    });
    
    return card;
}

function addToCart(product, quantity) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    
    // Mostrar notificación visual
    showNotification(`${product.name} agregado al carrito`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
    }
}

function clearCart() {
    if (cart.length === 0) {
        showNotification('El carrito ya está vacío');
        return;
    }
    
    if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        showNotification('🗑️ Carrito vaciado');
    }
}

function updateCartUI() {
    cartCount.textContent = cart.length;
    navCartBadge.textContent = cart.length;
    
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        cartSummary.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.images[0]}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-code">${item.code}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">−</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
        document.getElementById('total').textContent = `$${subtotal.toFixed(2)}`;
        cartSummary.style.display = 'block';
    }
}

function openCart() {
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartModal() {
    cartModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function toggleSearch() {
    searchContainer.classList.toggle('active');
    if (searchContainer.classList.contains('active')) {
        searchInput.focus();
    }
}

function handleSearch(e) {
    searchTerm = e.target.value.toLowerCase();
    filterProducts();
}

function filterByCategory(e) {
    const card = e.currentTarget;
    const category = card.dataset.category;
    
    if (currentCategory === category) {
        currentCategory = null;
        card.classList.remove('active');
    } else {
        categoryCards.forEach(c => c.classList.remove('active'));
        currentCategory = category;
        card.classList.add('active');
    }
    
    filterProducts();
}

function filterProducts() {
    let filtered = PRODUCTS;
    
    if (currentCategory) {
        filtered = filtered.filter(p => p.category === currentCategory);
        activeFilter.textContent = `Filtro: ${getCategoryLabel(currentCategory)}`;
        activeFilter.classList.add('active');
    } else {
        activeFilter.classList.remove('active');
    }
    
    if (searchTerm) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.code.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    
    renderProducts(filtered);
}


function sendWhatsApp() {
    if (cart.length === 0) {
        showNotification('❌ El carrito está vacío');
        return;
    }
    
    let message = '*Pedido desde Crystal Beauty Story*\n';
    message += '*Crystal M. Espinoza*\n\n';
    message += '*═══════════════════*\n';
    message += '*PRODUCTOS:*\n';
    message += '*═══════════════════*\n\n';
    
    cart.forEach(item => {
        message += `📦 ${item.name}\n`;
        message += `   Código: ${item.code}\n`;
        message += `   Cantidad: ${item.quantity}x\n`;
        message += `   $${item.price.toFixed(2)} c/u\n`;
        message += `   Subtotal: $${(item.price * item.quantity).toFixed(2)}\n\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `*═══════════════════*\n`;
    message += `*TOTAL: $${total.toFixed(2)}*\n`;
    message += `*═══════════════════*\n\n`;
    message += `Por favor confirma tu pedido. ¡Gracias!`;
    
    const phoneNumber = '593989237178';
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappURL, '_blank');
    showNotification('✅ Abriendo WhatsApp...');
}

function getCategoryLabel(category) {
    const labels = {
        'promociones': '🎉 Promociones',
        'kits': '📦 Kits',
        'perfumes-mujer': '💐 Perfumes Mujer',
        'maquillaje': '💄 Maquillaje',
        'cuidado-personal': '🧴 Cuidado Personal',
        'tratamiento-facial': '✨ Tratamiento Facial',
        'proteccion-solar': '☀️ Protección Solar',
        'bebes-ninos': '👶 Bebés y Niños',
        'joyas': '💎 Joyas',
        'mundo-hombre': '👨 Mundo Hombre'
    };
    return labels[category] || category;
}

function showNotification(message) {
    notificationEl.textContent = message;
    notificationEl.classList.add('show');
    
    setTimeout(() => {
        notificationEl.classList.remove('show');
    }, 2500);
}

function handleNavigation(e) {
    const page = e.currentTarget.dataset.page;
    
    // Actualizar elementos activos
    navItems.forEach(item => item.classList.remove('active'));
    e.currentTarget.classList.add('active');
    
    // Manejar navegación
    switch(page) {
        case 'home':
            currentCategory = null;
            categoryCards.forEach(c => c.classList.remove('active'));
            filterProducts();
            break;
        case 'store':
            // Mostrar todas las categorías
            currentCategory = null;
            categoryCards.forEach(c => c.classList.remove('active'));
            filterProducts();
            break;
        case 'cart':
            openCart();
            break;
        case 'profile':
            showNotification('👤 Funcionalidad de perfil próximamente');
            break;
        case 'settings':
            showNotification('⚙️ Configuración próximamente');
            break;
    }
}

// Métodos para futuras funcionalidades
const AppMethods = {
    // Inventario
    updateInventory: function(productId, quantity) {
        console.log('TODO: Actualizar inventario', productId, quantity);
    },
    
    // Clientes
    saveCustomer: function(customerData) {
        console.log('TODO: Guardar cliente', customerData);
    },
    
    // Deudas
    recordDebt: function(customerId, amount) {
        console.log('TODO: Registrar deuda', customerId, amount);
    },
    
    // Fidelización
    addLoyaltyPoints: function(customerId, points) {
        console.log('TODO: Agregar puntos de fidelización', customerId, points);
    },
    
    // Reportes
    generateReport: function(type, dateRange) {
        console.log('TODO: Generar reporte', type, dateRange);
    }
};
