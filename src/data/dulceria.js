export const CATALOG = [
    {
        cat: "Combos", highlight: true, items: [
            { id: "c1", e: "🍿", n: "Combo Pareja", d: "Canchita grande + 2 gaseosas medianas", p: 32.9 },
            { id: "c2", e: "🎬", n: "Combo Familiar", d: "2 canchitas grandes + 4 gaseosas", p: 54.9 },
            { id: "c3", e: "🌭", n: "Combo Hot Dog", d: "2 hot dogs + canchita mediana + 2 bebidas", p: 38.5 },
            { id: "c4", e: "⭐", n: "Combo Solo", d: "Canchita mediana + gaseosa mediana", p: 21.9 },
        ]
    },
    {
        cat: "Canchita", items: [
            { id: "p1", e: "🍿", n: "Canchita pequeña", d: "Salada o dulce", p: 10.9 },
            { id: "p2", e: "🍿", n: "Canchita mediana", d: "Salada o dulce", p: 14.9 },
            { id: "p3", e: "🍿", n: "Canchita grande", d: "Salada o dulce", p: 18.9 },
        ]
    },
    {
        cat: "Bebidas", items: [
            { id: "b1", e: "🥤", n: "Gaseosa mediana", d: "Sabor a elección", p: 9.5 },
            { id: "b2", e: "🥤", n: "Gaseosa grande", d: "Sabor a elección", p: 12.5 },
            { id: "b3", e: "💧", n: "Agua mineral", d: "500 ml", p: 5.5 },
            { id: "b4", e: "☕", n: "Café", d: "Caliente, 12 oz", p: 8.9 },
        ]
    },
    {
        cat: "Dulces y snacks", items: [
            { id: "d1", e: "🍫", n: "Chocolate", d: "Barra 40 g", p: 6.5 },
            { id: "d2", e: "🍬", n: "Gomitas", d: "Bolsa 80 g", p: 7.5 },
            { id: "d3", e: "🥨", n: "Nachos con queso", d: "Porción individual", p: 15.9 },
        ]
    },
    {
        cat: "Extras", items: [
            { id: "x1", e: "🧈", n: "Mantequilla extra", d: "Para tu canchita", p: 2.5 },
            { id: "x2", e: "🧀", n: "Salsa de queso", d: "Porción adicional", p: 3.5 },
        ]
    },
];

export const CITIES = {
    "Lima": ["Centro de Lima", "Miraflores", "San Isidro", "Surco", "San Miguel"],
    "Arequipa": ["Cercado", "Cayma"],
    "Trujillo": ["Centro", "Mall Plaza"],
    "Cusco": ["Centro histórico"],
};
