
const fr = {
    navbar: {
        about: 'À propos',
        technologies: 'Technologies',
        projects: 'Projets',
        trajectory: 'Parcours',
        contact: 'Contact',
    },

    about: {
        sectionTitle: 'À propos',
        roleDescription:
            "Développeur full stack spécialisé dans la création d'expériences web fluides et de systèmes fiables et évolutifs.",

        points: [
            {
                title: 'Mon parcours',
                desc: "Je suis un développeur passionné par la création d'expériences numériques modernes, performantes et accessibles. Mon parcours m'a permis de travailler sur différents types de projets et de développer une approche technique.",
            },
            {
                title: 'Mon approche',
                desc: "Je conçois et développe des applications web complètes, en accordant autant d’importance à l’expérience utilisateur qu’à la solidité de l’architecture. Je privilégie des interfaces intuitives, un code maintenable, des API claires et une gestion fiable des données. De la conception frontend à l’architecture backend, je veille aux performances, à la sécurité, à la qualité du code et à la capacité des applications à évoluer avec les besoins du projet.",
            },
            {
                title: 'Mes objectifs',
                desc: "Je souhaite continuer à développer mes compétences, découvrir de nouvelles technologies et participer à des projets ambitieux. Mon objectif est de créer des produits utiles qui combinent performance et fiabilité.",
            },
        ],
    },

    contact: {
        sectionTitle: 'Contact',
        intro:
            'Une application à concevoir, une interface à développer ou une architecture à faire évoluer ? Écrivez-moi directement.',
        successTitle: 'Message envoyé',
        sendAnother: 'Envoyer un autre message',

        fields: {
            name: 'Nom',
            email: 'Email',
            message: 'Message',
        },

        placeholders: {
            name: 'Votre nom',
            email: 'Votre_Email@exemple.com',
            message: 'Dites-moi en détail...',
        },

        send: 'Envoyer',
        sending: 'Envoi...',
    },

    hero: {
        role: 'Full stack développeur',
        titleTop: 'Full stack',
        titleBottom: 'Développeur',
        description: 'Je développe ce que vous voyez. Je maîtrise ce qui le fait fonctionner.',
    },

    square: {
        available: 'Disponible pour vos projets',
        downloadCv: 'Télécharger CV',
        downloadRecommendationLetter: 'Lettre de recommandation',
    },

    carousel: {
        noImage: 'Aucune image disponible',
        captureAlt: 'Capture',
    },

    projectDetails: {
        playground: 'Playground',
        noParameterRequired: 'Aucun paramètre requis',

        expensesDescription: 'Cette requête retourne toutes les notes de frais.',

        armiesDescription: "Cette requête récupère les armées Warhammer 40,000 depuis l'API Proxy Tactical.",
        universesDescription: "Cette requête récupère la liste des univers depuis l'API Proxy Tactical.",

        groupsDescription: "Cette requête récupère les groupes depuis l'API Bumblebees.",
        concertsDescription: "Cette requête récupère la liste des concerts depuis l'API Bumblebees.",

        loading: 'Chargement...',
        runRequest: 'Run request',
        endpointNotSimulated: 'Endpoint non simulé.',
    },

    expensePlayground: {
        fetchSuccess: 'Notes de frais récupérées avec succès.',

        idRequired: "L'identifiant de la note de frais est obligatoire.",
        idInvalid: "L'identifiant de la note de frais est invalide.",
        notFound: 'Note de frais introuvable.',

        labelRequired: 'Le champ libellé est obligatoire.',
        labelMinLength: 'Le libellé doit contenir au moins 3 caractères.',

        categoryRequired: 'Le champ catégorie est obligatoire.',
        categoryMinLength: 'La catégorie doit contenir au moins 3 caractères.',

        amountRequired: 'Le champ montant est obligatoire.',
        amountInvalid: 'Le montant doit être un nombre strictement supérieur à 0.',

        statusRequired: 'Le statut est obligatoire.',
        statusInvalid: 'Le statut est invalide.',

        invalidData: 'Les données envoyées sont invalides.',
        updateSuccess: 'Note de frais mise à jour avec succès.',
    },

    hubPlayground: {
        invalidRequestFormat: 'Format de requête invalide.',

        nameRequired: 'Le champ nom est obligatoire.',
        categoryRequired: 'Le champ catégorie est obligatoire.',

        nameMinLength: 'Le nom doit contenir au moins 3 caractères.',
        categoryMinLength: 'La catégorie doit contenir au moins 3 caractères.',

        invalidData: 'Les données envoyées sont invalides.',

        duplicateApplication: 'Une application avec ce nom existe déjà.',
        duplicateName: 'Ce nom est déjà utilisé.',

        createSuccess: 'Application créée avec succès.',

        idRequired: "L'identifiant de l'application est obligatoire.",
        idInvalid: "L'identifiant de l'application est invalide.",

        notFound: 'Application introuvable.',
        fetchSuccess: 'Application récupérée avec succès.',
    },

    proxyTacticalPlayground: {
        armiesFetchError: 'Impossible de récupérer les armées.',
        armiesFetchSuccess: 'Armées Warhammer 40,000 récupérées avec succès.',
        universesFetchError: 'Impossible de récupérer les univers.',
        universesFetchSuccess: 'Univers récupérés avec succès.',
        serverUnavailable: 'Impossible de contacter le serveur.',
    },

    bumblebeesPlayground: {
        groupsFetchError: 'Impossible de récupérer les groupes..',
        groupsFetchSuccess: 'Groupes récupérés avec succès.',
        concertsFetchError: 'Impossible de récupérer les concerts.',
        concertsFetchSuccess: 'Concerts récupérés avec succès.',
        serverUnavailable: 'Impossible de contacter le serveur.',
    },

    expensePutForm: {
        requestBody: 'Request body',
        expenseId: 'Expense ID',
        label: 'Libellé',
        amount: 'Montant',
        category: 'Catégorie',
        status: 'Statut',

        placeholders: {
            label: 'Déplacement client Bruxelles',
        },

        categoryPlaceholder: 'Sélectionner une catégorie',
        statusPlaceholder: 'Sélectionner un statut',

        categories: {
            car: 'Voiture',
            bike: 'Vélo',
            publicTransport: 'Transport en commun',
        },

        statuses: {
            pending: 'En attente',
            approved: 'Validée',
            rejected: 'Refusée',
        },
    },

    hubPostForm: {
        requestBody: 'Request body',
        name: 'Nom',
        category: 'Catégorie',
    },

    responseConsole: {
        console: 'Console',
        status: 'Statut',
        time: 'Temps',
        loading: '// Chargement des données et réveil du serveur Vercel...',
        waiting: "// En attente d'une requête...",
    },

    workSection: {
        sectionTitle: 'Projets',
        hide: 'Masquer',
        testApi: "Tester l’API",
        playgroundSoon: 'Playground bientôt disponible pour',
    },

    stackSection: {
        sectionTitle: 'Technologies',
        categories: {
            languages: 'Langages et framework',
            databases: 'Bases de données',
            infrastructure: 'Infrastructure',
            tools: 'Outils',
        },
    },

    trajectorySection: {
        sectionTitle: 'Parcours',

        items: [
            {
                period: '2025 — 2026',
                role: 'Développeur backend',
                company: 'SWCS',
                description:
                    "Développement d'applications pour les besoins internes de l'entreprise, en utilisant des technologies modernes et en suivant les meilleures pratiques de développement.",
            },
            {
                period: '2024 — 2025',
                role: 'Stage développeur backend',
                company: 'WallIndustries',
                description:
                    "Développement d'applications backend pour la gestion des données internes.",
            },
            {
                period: '2023 — 2024',
                role: 'Étudiant développeur',
                company: 'IFAPME',
                description:
                    'Études en développement web, avec un accent sur les technologies modernes et les meilleures pratiques de développement.',
            },
        ],
    },
};

export default fr;
