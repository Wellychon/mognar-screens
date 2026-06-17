"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        return res.status(404).json({ error: 'E-mail não encontrado' });
    }
    // Simplified for POC
    return res.json({ token: 'fake-jwt-token', user: { id: user.id, name: user.name, persona: user.persona } });
});
app.get('/api/projects', async (req, res) => {
    const projects = await prisma.project.findMany({
        include: {
            users: { include: { user: true } },
            stages: true
        }
    });
    res.json(projects);
});
app.get('/api/projects/:id', async (req, res) => {
    const project = await prisma.project.findUnique({
        where: { id: Number(req.params.id) },
        include: {
            stages: true,
            categories: { include: { tasks: true } },
            checklists: { include: { items: { include: { photos: true } } } },
            documents: true,
            meetings: true,
            reports: true,
            purchases: true
        }
    });
    res.json(project);
});
app.get('/api/users', async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map