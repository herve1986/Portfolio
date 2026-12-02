
const eng = {
    navbar: {
        about: 'About',
        technologies: 'Technologies',
        projects: 'Projects',
        trajectory: 'Journey',
        contact: 'Contact',
    },

    about: {
        sectionTitle: 'About',
        roleDescription:
            'Full stack developer specializing in creating seamless web experiences and reliable, scalable systems.',

        points: [
            {
                title: 'My journey',
                desc: 'I am a developer passionate about creating modern, high-performance and accessible digital experiences. My career has allowed me to work on different types of projects and develop a strong technical approach.',
            },
            {
                title: 'My approach',
                desc: 'I design and develop end-to-end web applications, placing equal emphasis on the user experience and the robustness of the architecture. I prioritize intuitive interfaces, maintainable code, clear APIs, and reliable data management. From front-end design to back-end architecture, I ensure performance, security, code quality, and the applications’ ability to scale with the project’s needs.',
            },
            {
                title: 'My goals',
                desc: 'I want to continue developing my skills, discovering new technologies and contributing to ambitious projects. My goal is to build useful products that combine performance and reliability.',
            },
        ],
    },

    contact: {
        sectionTitle: 'Contact',

        intro:
            'Need to design an app, develop an interface, or upgrade an architecture? Email me directly.',

        successTitle: 'Message sent',
        sendAnother: 'Send another message',

        fields: {
            name: 'Name',
            email: 'Email',
            message: 'Message',
        },

        placeholders: {
            name: 'Your name',
            email: 'Your_Email@example.com',
            message: 'Tell me more about it...',
        },

        send: 'Send',
        sending: 'Sending...',
    },

    hero: {
        role: 'Full stack developer',
        titleTop: 'Full stack',
        titleBottom: 'Developer',
        description: 'I develop what you see. I understand how it works.',
    },

    square: {
        available: 'Available for your projects',
        downloadCv: 'Download CV',
        downloadRecommendationLetter: 'Recommendation Letter',
    },

    carousel: {
        noImage: 'No image available',
        captureAlt: 'Screenshot',
    },

    projectDetails: {
        playground: 'Playground',
        noParameterRequired: 'No parameter required',

        expensesDescription: 'This request returns all expense reports.',

        armiesDescription: 'This request retrieves the Warhammer 40,000 armies from the Proxy Tactical API.',
        universesDescription: 'This request retrieves the list of universes from the Proxy Tactical API.',

        groupsDescription: 'This request retrieves the groups from the Bumblebees API.',
        concertsDescription: 'This request retrieves the list of concerts from the Bumblebees API.',

        loading: 'Loading...',
        runRequest: 'Run request',
        endpointNotSimulated: 'Endpoint not simulated.',
    },

    expensePlayground: {
        fetchSuccess: 'Expense reports retrieved successfully.',

        idRequired: 'The expense report ID is required.',
        idInvalid: 'The expense report ID is invalid.',
        notFound: 'Expense report not found.',

        labelRequired: 'The label field is required.',
        labelMinLength: 'The label must contain at least 3 characters.',

        categoryRequired: 'The category field is required.',
        categoryMinLength: 'The category must contain at least 3 characters.',

        amountRequired: 'The amount field is required.',
        amountInvalid: 'The amount must be a number strictly greater than 0.',

        statusRequired: 'The status is required.',
        statusInvalid: 'The status is invalid.',

        invalidData: 'The submitted data is invalid.',
        updateSuccess: 'Expense report updated successfully.',
    },

    hubPlayground: {
        invalidRequestFormat: 'Invalid request format.',

        nameRequired: 'The name field is required.',
        categoryRequired: 'The category field is required.',

        nameMinLength: 'The name must contain at least 3 characters.',
        categoryMinLength: 'The category must contain at least 3 characters.',

        invalidData: 'The submitted data is invalid.',

        duplicateApplication: 'An application with this name already exists.',
        duplicateName: 'This name is already in use.',

        createSuccess: 'Application created successfully.',

        idRequired: 'The application ID is required.',
        idInvalid: 'The application ID is invalid.',

        notFound: 'Application not found.',
        fetchSuccess: 'Application retrieved successfully.',
    },

    proxyTacticalPlayground: {
        armiesFetchError: 'Unable to retrieve armies.',
        armiesFetchSuccess: 'Warhammer 40,000 armies retrieved successfully.',
        universesFetchError: 'Unable to retrieve universes.',
        universesFetchSuccess: 'Universes retrieved successfully.',
        serverUnavailable: 'Unable to contact the server.',
    },

    bumblebeesPlayground: {
        groupsFetchError: 'Unable to retrieve groups.',
        groupsFetchSuccess: 'Groups retrieved successfully.',
        concertsFetchError: 'Unable to retrieve concerts.',
        concertsFetchSuccess: 'Concerts retrieved successfully.',
        serverUnavailable: 'Unable to contact the server.',
    },

    expensePutForm: {
        requestBody: 'Request body',
        expenseId: 'Expense ID',
        label: 'Label',
        amount: 'Amount',
        category: 'Category',
        status: 'Status',

        placeholders: {
            label: 'Client trip to Brussels',
        },

        categoryPlaceholder: 'Select a category',
        statusPlaceholder: 'Select a status',

        categories: {
            car: 'Car',
            bike: 'Bike',
            publicTransport: 'Public transport',
        },

        statuses: {
            pending: 'Pending',
            approved: 'Approved',
            rejected: 'Rejected',
        },
    },

    hubPostForm: {
        requestBody: 'Request body',
        name: 'Name',
        category: 'Category',
    },

    responseConsole: {
        console: 'Console',
        status: 'Status',
        time: 'Time',
        loading: '// Loading data while waking up the Vercel server...',
        waiting: '// Waiting for a request...',
    },

    workSection: {
        sectionTitle: 'Projects',
        hide: 'Hide',
        testApi: 'Test API',
        playgroundSoon: 'Playground coming soon for',
    },

    stackSection: {
        sectionTitle: 'Technologies',
        categories: {
            languages: 'Languages',
            databases: 'Databases',
            infrastructure: 'Infrastructure',
            tools: 'Tools',
        },
    },

    trajectorySection: {
        sectionTitle: 'Journey',

        items: [
            {
                period: '2025 — 2026',
                role: 'Backend Developer',
                company: 'SWCS',
                description:
                    'Development of applications for internal company needs, using modern technologies and following development best practices.',
            },
            {
                period: '2024 — 2025',
                role: 'Backend Developer Intern',
                company: 'WallIndustries',
                description:
                    'Development of backend applications for internal data management.',
            },
            {
                period: '2024 — 2026',
                role: 'Developer Student',
                company: 'IFAPME',
                description:
                    'Web development studies with a focus on modern technologies and development best practices.',
            },
        ],
    },
};

export default eng;
