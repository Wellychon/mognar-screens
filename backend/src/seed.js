"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
async function main() {
    const passwordHash = await bcryptjs_1.default.hash('123456', 10);
    // Users
    const marcelo = await prisma.user.create({
        data: { name: 'Marcelo', email: 'admin@mognar.com', password: passwordHash, persona: 'Admin' }
    });
    const joyce = await prisma.user.create({
        data: { name: 'Joyce', email: 'gestor@mognar.com', password: passwordHash, persona: 'Gestor' }
    });
    const maria = await prisma.user.create({
        data: { name: 'Maria Laura', email: 'arquiteto@mognar.com', password: passwordHash, persona: 'Arquiteto' }
    });
    const jeffer = await prisma.user.create({
        data: { name: 'Jeffer', email: 'arquiteto2@mognar.com', password: passwordHash, persona: 'Arquiteto' }
    });
    const rafael = await prisma.user.create({
        data: { name: 'Rafael', email: 'engenheiro@mognar.com', password: passwordHash, persona: 'Engenheiro' }
    });
    const cliente = await prisma.user.create({
        data: { name: 'Mognar', email: 'cliente@mognar.com', password: passwordHash, persona: 'Cliente' }
    });
    // Project
    const project = await prisma.project.create({
        data: {
            name: 'Restaurante TARI',
            client_id: cliente.id,
            gestor_id: joyce.id,
            type: 'Reforma',
            address: 'Rua Exemplo, 123',
            start_date: new Date('2026-04-01T10:00:00Z'),
            current_stage: 6, // Gestão de Obra
            status: 'Verde'
        }
    });
    // Project Users
    await prisma.projectUser.createMany({
        data: [
            { project_id: project.id, user_id: joyce.id },
            { project_id: project.id, user_id: maria.id },
            { project_id: project.id, user_id: jeffer.id },
            { project_id: project.id, user_id: rafael.id },
            { project_id: project.id, user_id: cliente.id }
        ]
    });
    // Stages
    const stageNames = [
        'Briefing',
        'Estudo Preliminar',
        'Compatibilização',
        'Projeto Executivo',
        'Orçamentação',
        'Gestão de Obra'
    ];
    for (let i = 0; i < stageNames.length; i++) {
        await prisma.stage.create({
            data: {
                project_id: project.id,
                stage_number: i + 1,
                name: stageNames[i],
                status: i < 5 ? 'Aprovada' : 'Em andamento',
            }
        });
    }
    // Gantt Categories & Tasks
    const categories = ['Civil', 'Hidráulica', 'Elétrica', 'Revestimentos', 'Pintura', 'Serviços Finais'];
    for (const catName of categories) {
        const category = await prisma.ganttCategory.create({
            data: { project_id: project.id, name: catName }
        });
        // Add 5 tasks to each category roughly (total 33 tasks in reality, 5 * 6 = 30)
        for (let j = 0; j < 5; j++) {
            await prisma.ganttTask.create({
                data: {
                    category_id: category.id,
                    name: `Atividade ${j + 1} de ${catName}`,
                    duration: 5,
                    start_date: new Date('2026-04-15T00:00:00Z'),
                    progress: j === 0 ? 100 : j === 1 ? 50 : 0
                }
            });
        }
    }
    // Purchases (Materials and Labor)
    for (let i = 0; i < 11; i++) {
        await prisma.purchase.create({
            data: {
                project_id: project.id,
                item_name: `Material ${i + 1}`,
                supplier: 'Fornecedor A',
                value: 49350 / 11,
                payment_method: 'PIX',
                deadline: new Date('2026-05-01T00:00:00Z'),
                status: 'Entregue'
            }
        });
    }
    for (let i = 0; i < 14; i++) {
        await prisma.purchase.create({
            data: {
                project_id: project.id,
                item_name: `Mão de Obra ${i + 1}`,
                supplier: 'Equipe B',
                value: 286914 / 14,
                payment_method: 'Boleto',
                deadline: new Date('2026-05-15T00:00:00Z'),
                status: 'Pendente'
            }
        });
    }
    console.log('Seeding completed!');
}
main()
    .catch((e) => console.error(e))
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map