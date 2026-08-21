import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Gym Booking API",
            version: "1.0.0",
            description:
                "API for managing gym class sessions and member bookings",
        },

        servers: [
            {
                url: "http://localhost:5000",
                description: "Local Server",
            },
        ],

        tags: [
            {
                name: "Auth",
                description: "Authentication endpoints",
            },
            {
                name: "Users",
                description: "User Authentication",
            },
            {
                name: "Class Sessions",
                description: "Gym class session endpoints",
            },
            {
                name: "Bookings",
                description: "Booking endpoints",
            },
        ],
    },

    apis: ["./src/**/*.ts"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

export default swaggerSpec;