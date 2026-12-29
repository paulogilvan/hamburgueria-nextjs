const { PrismaClient } = require('../src/generated/prisma');

const prisma = new PrismaClient()

// Fotos gratuitas do Unsplash. x e y (0 a 1) marcam o centro do lanche no corte.
// Para usar fotos suas, ponha o arquivo em public/burgers e troque por image: 'arquivo.jpg'.
const foto = (id: string, x: number, y: number, zoom = 1) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=focalpoint&ar=8:7&fp-x=${x}&fp-y=${y}&fp-z=${zoom}&w=1200&q=80`;

async function main() {
    const burgers = [
        {
            id: 1,
            name: 'X-Burger',
            price: 26.9,
            // https://unsplash.com/photos/_qxbJUr9RqI
            image: foto('1571091718767-18b5b1457add', 0.62, 0.5),
            ingredients: 'Hambúrguer bovino, queijo, tomate, cebola, picles e alface'
        },
        {
            id: 2,
            name: 'X-Bacon',
            price: 32.9,
            // https://unsplash.com/photos/9Bqiusimq6M
            image: foto('1598182198871-d3f4ab4fd181', 0.5, 0.5),
            ingredients: 'Hambúrguer bovino, cheddar, bacon, cebola caramelizada, picles e molho da casa'
        },
        {
            id: 3,
            name: 'Duplo Cheddar',
            price: 38.9,
            // https://unsplash.com/photos/6nPusAuBdOw
            image: foto('1639020715088-e7afebe6cb25', 0.5, 0.6),
            ingredients: 'Dois hambúrgueres bovinos, cheddar em dobro e cebola roxa'
        },
        {
            id: 4,
            name: 'Frango Crocante',
            price: 29.9,
            // https://unsplash.com/photos/UDYjeBwFZf8
            image: foto('1637710847214-f91d99669e18', 0.5, 0.5),
            ingredients: 'Frango empanado, cebola roxa e maionese da casa'
        },
        {
            id: 5,
            name: 'Veggie',
            price: 30.9,
            // https://unsplash.com/photos/mBdGdycNse8
            image: foto('1788601405384-c749fb2147f9', 0.5, 0.5),
            ingredients: 'Hambúrguer vegetal, queijo, tomate e alface'
        },
        {
            id: 6,
            name: 'X-Tudo',
            price: 41.9,
            // https://unsplash.com/photos/cvHxQExdKw8
            image: foto('1601894087104-0c18bc34dbd6', 0.5, 0.62, 1.5),
            ingredients: 'Hambúrguer bovino, queijo, bacon, ovo, tomate e alface'
        }
    ];


    for (const { id, ...data } of burgers) {
        // update preenchido: troca as pizzas já cadastradas pelos hambúrgueres
        await prisma.product.upsert({
            where: { id },
            update: data,
            create: data
        });
    }
}
main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })