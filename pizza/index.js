class Pizza {
    constructor (nombre, precio, ingredientes = []){
        this.nombre = nombre
        this.precio = precio
        this.ingredientes = ingredientes
    }

    mostrar (){
        return `${this.nombre}->${this.precio} Euros`
    }
}

class Ingrediente {
    constructor (nombre, precio = 0, esExtra = false){
        this.nombre = nombre
        this.precio = precio
        this.esExtra = esExtra
    }
}

class Ticket {
    constructor (pizzas, extras = []){
        this.pizzas = pizzas
        this.extras = extras
    }

    calcularTicket(){
        const precioBase = this.pizzas.precio
        const precioExtras = this.extras.reduce((total, extra) => total + extra.precio, 0)
        const total = precioBase + precioExtras
        return parseFloat(total.toFixed(2))
    }

    mostrar() {
        let texto = `Pizza: ${this.pizzas.nombre} -> ${this.pizzas.precio}€\n`;
        for (let extra of this.extras) {
            texto += `Extra: ${extra.nombre} -> ${extra.precio}€\n`;
        }
        texto += `TOTAL: ${this.calcularTicket()}€`;
        return texto;
    }
}

const tomateNatural = new Ingrediente('Tomate', 0.90, true);
const champinones = new Ingrediente('Champiñones', 0.90, true);
const jamonDulce = new Ingrediente('Jamón Dulce', 0.90, true);
const quesoMozzarela = new Ingrediente('Queso Mozzarela', 0.90, true);
const alcachofas = new Ingrediente('Alcachofas', 0.90, true);
const atun = new Ingrediente('Atún', 0.90, true);
const gourmet = new Ingrediente (['Aceitunas', 'Alcaparras', 'Jamón', 'Pollo'], 1.20, true);
const premium = new Ingrediente (['Anchoas', 'salmón', 'ternera'], 2.20, true);
const barbacoa = new Ingrediente('Salsa Barbacoa', 1.00, true );
const picante = new Ingrediente('Salsa Picante', 0.90, true);
const bordeRelleno = new Ingrediente('Borde relleno de queso', 1.20, true);

const marguerita = new Pizza('Marguerita', 9.30, ['Tomate', 'Mozzarella', 'Albahaca']);
const prosciutto = new Pizza('Prosciutto', 12.00, ['Tomate', 'Mozzarella', 'Jamón dulce', 'oregano']);
const proscciutoFungi = new Pizza('Prosciutto e funghi', 12.50, ['Tomate', 'Mozzarella', 'Jamón dulce','Champiñones', 'oregano']);
const cuattroStagioni = new Pizza('4 stagioni', 12.50, ['Tomate', 'Mozzarella', 'Jamón dulce','Champiñones','alcachofas','olivas', 'oregano']);


const miPedido = new Ticket(proscciutoFungi, [atun, premium]);

console.log(miPedido.mostrar());




